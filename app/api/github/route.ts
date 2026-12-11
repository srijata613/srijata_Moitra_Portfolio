import { NextResponse } from "next/server";

export const revalidate = 3600;

const QUERY = `
query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

export async function GET(req: Request) {
  const login = process.env.NEXT_PUBLIC_GITHUB_USERNAME;
  const token = process.env.GITHUB_TOKEN;
  if (!login || !token) {
    return NextResponse.json({ error: "GitHub is not configured" }, { status: 503 });
  }

  const now = new Date();
  const asked = Number(new URL(req.url).searchParams.get("year"));
  const year = Number.isInteger(asked) && asked >= 2008 && asked <= now.getUTCFullYear() ? asked : now.getUTCFullYear();
  const from = new Date(Date.UTC(year, 0, 1)).toISOString();
  const to = new Date(Date.UTC(year, 11, 31, 23, 59, 59)).toISOString();

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login, from, to } }),
    next: { revalidate: 3600 }
  });
  if (!res.ok) {
    return NextResponse.json({ error: "GitHub request failed" }, { status: 502 });
  }

  const json = await res.json();
  const weeks = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!weeks) {
    return NextResponse.json({ error: "No contribution data" }, { status: 502 });
  }

  const contributions: { date: string; count: number }[] = [];
  for (const w of weeks) {
    for (const d of w.contributionDays) contributions.push({ date: d.date, count: d.contributionCount });
  }
  return NextResponse.json({ contributions });
}