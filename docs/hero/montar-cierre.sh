#!/bin/bash
# uso: montar.sh esc|cel -> ../cierre/hero-<modo>-master.mp4 (5 escenas + cierre con el logo original)
set -e
D="$(cd "$(dirname "$0")" && pwd)"
cd "$D/../r7/stock/hd"
M=$1
LOGO=/c/NODO/almas-lindas/sitio/src/assets/marca/logo-almas-lindas.png
G="eq=saturation=0.86:contrast=1.03:gamma=0.98,colorbalance=rs=0.03:bs=0.02:rh=0.02:bh=-0.02,fps=24,format=yuv420p"
if [ "$M" = esc ]; then
 W=1280; H=720; LX=${LX:-880}; LY=${LY:-360}; LD=${LD:-200}; R=${R:-430}
 S1F=3996901.mp4; S1T=28.8; S1L=4.2
 C1="scale=$W:$H"; C2="scale=$W:$H"; C3="scale=$W:$H"; C4="scale=$W:$H"; C5="scale=$W:$H"
 S4F=3741676.mp4; S4T=0.05; S3T=2.4
else
 W=540; H=960; LX=${LX:-270}; LY=${LY:-150}; LD=${LD:-190}; R=${R:-380}
 S1F=8467542.mp4; S1T=8.8; S1L=4.2
 C1="scale=$W:$H"
 C2="crop=608:1080:560:0,scale=$W:$H"
 C3="crop=608:1080:780:0,scale=$W:$H"
 C4="crop=900:1600:120:0,scale=$W:$H"
 C5="crop=405:720:260:0,scale=$W:$H"
 S4F=30365363.mp4; S4T=0.3; S3T=6.0
fi
P=1.2                                   # vuelta desde el cierre: los 1,2 s previos a la escena 1
S1P=$(awk "BEGIN{print $S1T-$P}")
# Fondo del cierre: ciruela oscura y cálida con un halo tenue detrás del logo (sin blancos)
ffmpeg -v error -y -f lavfi -i "color=c=black:s=${W}x${H}:d=1" -frames:v 1 -vf "format=rgb24,geq=\
r='36+28*pow(max(0\,1-hypot(X-$LX\,Y-$LY)/$R)\,2)':\
g='20+15*pow(max(0\,1-hypot(X-$LX\,Y-$LY)/$R)\,2)':\
b='28+17*pow(max(0\,1-hypot(X-$LX\,Y-$LY)/$R)\,2)'" "$D/fondo-$M.png"
ffmpeg -v error -y -i "$LOGO" -vf "scale=$LD:$LD:flags=lanczos" "$D/logo-$M.png"
OX=$((LX-LD/2)); OY=$((LY-LD/2))
ffmpeg -v error -y \
 -ss $S1T -t $S1L -i $S1F \
 -ss 4 -t 5 -i 29256985.mp4 \
 -ss $S3T -t 4 -i 34039157.mp4 \
 -ss $S4T -t 5.05 -i $S4F \
 -ss 1.2 -t 5 -i m45893.mp4 \
 -ss $S1P -t $P -i $S1F \
 -loop 1 -t 6.8 -framerate 24 -i "$D/fondo-$M.png" \
 -loop 1 -t 6.8 -framerate 24 -i "$D/logo-$M.png" \
 -filter_complex "\
[0:v]$C1,$G,settb=1/24,setpts=PTS-STARTPTS[a];\
[1:v]$C2,$G,settb=1/24,setpts=PTS-STARTPTS[b];\
[2:v]$C3,setpts=1.25*(PTS-STARTPTS),$G,settb=1/24[c];\
[3:v]$C4,$G,settb=1/24,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=0.2,trim=0:5[d];\
[4:v]$C5,$G,settb=1/24,setpts=PTS-STARTPTS[e];\
[5:v]$C1,$G,settb=1/24,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=0.3[f];\
[7:v]format=rgba,fade=t=in:st=1.4:d=1.2:alpha=1,fade=t=out:st=4.6:d=0.8:alpha=1[l];\
[6:v]noise=alls=2:allf=t,format=yuv420p[k0];\
[k0][l]overlay=$OX:$OY:format=auto,fps=24,format=yuv420p,settb=1/24,setpts=PTS-STARTPTS[k];\
[a][b]xfade=transition=fade:duration=1:offset=3.2[ab];\
[ab][c]xfade=transition=fade:duration=1:offset=7.2[abc];\
[abc][d]xfade=transition=fade:duration=1:offset=11.2[abcd];\
[abcd][e]xfade=transition=fade:duration=1:offset=15.2[abcde];\
[abcde][k]xfade=transition=fade:duration=1.2:offset=19.0[ak];\
[ak][f]xfade=transition=fade:duration=$P:offset=24.6,trim=0:25.8,setpts=PTS-STARTPTS[v]" \
 -map "[v]" -an -c:v libx264 -crf 12 -preset slow -pix_fmt yuv420p "$D/hero-$M-master.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/hero-$M-master.mp4"
