"""Verify the public course produced by a daily deployment."""
import argparse
import datetime as dt
import os
from pathlib import Path
import time
import urllib.request

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://kkkallio.github.io/Jianmu/"
COURSE = "modules/language/dutch/"


def fetch(path, run, attempt):
    stamp = f"jianmu-check={run}-{attempt}"
    request = urllib.request.Request(SITE + path + "?" + stamp,
                                     headers={"Cache-Control": "no-cache", "User-Agent": "Jianmu-Pages-Check"})
    with urllib.request.urlopen(request, timeout=15) as response:
        if response.url.split("?", 1)[0] != SITE + path:
            raise ValueError(f"Unexpected redirect for {path}: {response.url}")
        return response.read()


def verify(day, date, run, attempt):
    lesson = f"lessons/day-{day:03}.html"
    previous = f"lessons/day-{day-1:03}.html"
    image = f"assets/social/day-{day:03}.png"
    page = fetch(COURSE + lesson, run, attempt).decode()
    if f"<!-- generated-date: {date} -->" not in page or f'href="day-{day-1:03}.html"' not in page:
        raise ValueError("Public lesson date or previous-day link is missing")
    if f'property="og:image" content="{SITE}{image}"' not in page:
        raise ValueError("Public lesson is missing its PNG metadata")
    if f'href="{lesson}"' not in fetch(COURSE, run, attempt).decode():
        raise ValueError("Public course catalog lacks the new link")
    if f'href="day-{day:03}.html"' not in fetch(COURSE + previous, run, attempt).decode():
        raise ValueError("Previous public lesson lacks its next-day link")
    public_image = fetch(image, run, attempt)
    expected_image = (ROOT / image).read_bytes()
    if public_image != expected_image:
        raise ValueError("Public PNG differs from the deployed commit")
    return SITE + COURSE + lesson


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("day", type=int)
    parser.add_argument("date")
    parser.add_argument("commit")
    args = parser.parse_args()
    dt.date.fromisoformat(args.date)
    for attempt in range(20):
        try:
            url = verify(args.day, args.date, args.commit, attempt)
        except (OSError, ValueError) as error:
            print(f"Public check {attempt + 1}/20: {error}", flush=True)
            if attempt == 19:
                raise
            time.sleep(15)
        else:
            report = (f"公开验证通过 · Day {args.day:03}\n\n"
                      f"课程页、课程目录、上一课的下一课链接及 PNG 均已验证。\n\n"
                      f"提交 `{args.commit}`\n\n[{url}]({url})\n\n"
                      "外部听力播放和真实移动设备交互未在此工作流中实测。\n")
            print(report)
            if summary := os.getenv("GITHUB_STEP_SUMMARY"):
                with open(summary, "a") as output:
                    output.write(report)
            return


if __name__ == "__main__":
    main()
