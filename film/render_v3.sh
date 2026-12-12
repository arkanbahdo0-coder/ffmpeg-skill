#!/bin/bash
cd /home/user/work/koepenick/film
run(){ for r in "$@"; do set -- $r; node video_range.js out/film.html out/fr $1 $2 >> out/r3_$$.log 2>&1; done; echo done >> out/r3_$$.log; }
run "231 382" "453 550" "619 669" "775 853" "969 3600" &
run "3600 6230" &
run "6230 8850" &
run "8850 11465" &
wait
echo ALLDONE > out/r3_done
