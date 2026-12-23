#!/bin/bash
# suite.sh <app> <port> <label> [fast]
A=$1;P=$2;L=$3;T=/home/claude/hablemos-dev/tests;O=/home/claude/scratch/$L;mkdir -p $O
S=$(ls -d /root/.claude/skills/synced/*/isaymotion-app-design/scripts|head -1)
for c in data cloze transform verbs extras pairs vocab numbers pictures examples listen errors reply; do echo "== $c"; node $T/${c}_check.js $A 2>&1|tail -4; done
echo "== sw"; python3 $S/check_sw.py $A 2>&1|tail -3
[ "$4" = fast ] && exit
for c in cloze verbs pairs vocab numbers pictures leveltest drills2 listen; do echo "== smoke $c"; python3 $T/${c}_smoke.py http://localhost:$P 2>&1|tail -3; done
echo "== drills"; python3 $T/drills_smoke.py http://localhost:$P/ 2>&1|tail -3
echo "== design"; python3 $T/check_design_es.py $A --browser 2>&1|tail -5; rm -rf $A/_qa
echo "== smoke"; python3 $T/smoke.py http://localhost:$P/index.html $O/hb 2>&1|tail -14
echo SUITE DONE
