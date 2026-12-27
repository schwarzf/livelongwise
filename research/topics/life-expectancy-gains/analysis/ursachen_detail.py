"""Z9 (nachträglich): alle Hauptgruppen für ausgewählte Länder; prüft vor allem ungenau bezeichnete Todesfälle. python3 -I ursachen_detail.py"""
import csv,os
H=os.path.dirname(os.path.abspath(__file__));D={}
for r in csv.DictReader(open(f'{H}/oecd_ursachen_detail.csv')):
    if r['OBS_VALUE']: D.setdefault((r['REF_AREA'],r['DEATH_CAUSE']),{})[int(r['TIME_PERIOD'])]=float(r['OBS_VALUE'])
def m(c,k,y):
    s=D.get((c,k),{}); v=[s[t] for t in(y-1,y,y+1) if t in s]; return sum(v)/len(v) if len(v)>=2 else None
G=dict(CICDCIRC='Kreislauf',CICDTUME='Neubild.',CICDREPS='Atemwege',CICDSYMP='ungenau/Altersschwäche',CICDDIGE='Verdauung',CICDENDO='Stoffwechsel',CICDINFE='Infekt',CICDNERV='Nerven',CICDMNBR='Psyche/Demenz',CICDMNTL='Psyche',CICDGENI='Niere/Harn',CICDEXTC='äußere',CICDSANG='Blut',CICDPEAU='Haut',CICDOSTE='Skelett')
print(sorted({k[1] for k in D}))
for c in sorted({k[0] for k in D}):
    t=m(c,'_T',1998),m(c,'_T',2018); d=t[0]-t[1]; s=0; o=[]
    for k,n in G.items():
        a,b=m(c,k,1998),m(c,k,2018)
        if a is None or b is None: continue
        s+=100*(a-b)/d; o.append((100*(a-b)/d,f"{n} {a:.0f}->{b:.0f} ({100*(a-b)/d:.0f} %)"))
    print(c,f"{t[0]:.0f}->{t[1]:.0f}",'; '.join(x[1] for x in sorted(o,reverse=True)),'| erfasst',round(s),'%')
