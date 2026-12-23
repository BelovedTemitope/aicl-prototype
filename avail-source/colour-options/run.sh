set -e
cd /home/claude/avail; NEXT_PUBLIC_BASE=/aicl-prototype/avail npm run build >/tmp/b.log 2>&1 || { tail -30 /tmp/b.log; exit 1; }
rm -rf /tmp/pv4/aicl-prototype/avail; cp -r out /tmp/pv4/aicl-prototype/avail
for t in ${T:-a b c d e}; do for w in ${W:-1440 390}; do CSS=/home/claude/themes/$t.css TAG=$t- python3 /home/claude/qa/shott.py http://localhost:8125/aicl-prototype/avail /tmp/th1 $w $([ $w = 390 ] && echo 844 || echo 900) / 2>/dev/null; done; done
