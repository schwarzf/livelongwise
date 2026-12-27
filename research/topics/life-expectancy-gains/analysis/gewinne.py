"""Zuwachs der ferneren Lebenserwartung mit 65/60. Aufruf: python3 -I gewinne.py  (Regeln: METHODE.md)"""
import csv,json,os,statistics as st
H=os.path.dirname(os.path.abspath(__file__))
D={}
for r in csv.DictReader(open(f'{H}/oecd_le.csv')):
    if r['MEASURE']=='LFEXP' and r['SEX'] in 'MF' and r['OBS_VALUE']:
        D.setdefault((r['REF_AREA'],r['AGE'],r['SEX']),{})[int(r['TIME_PERIOD'])]=float(r['OBS_VALUE'])
MODELL=set('IND CHN IDN ZAF PER THA BRA RUS UKR ARG COL MEX TUR'.split()); KLEIN={'ISL','LUX'}
C=sorted({k[0] for k in D}-MODELL-KLEIN)
def ser(c,age,sex):
    if sex=='B':
        a,b=D.get((c,age,'M'),{}),D.get((c,age,'F'),{}); return {y:(a[y]+b[y])/2 for y in a if y in b}
    return D.get((c,age,sex),{})
def smooth(s): return {y:(s[y-1]+s[y]+s[y+1])/3 for y in s if y-1 in s and y+1 in s}
def windows(age,sex,L,cs=C,a0=1971,z1=2018):
    S={c:smooth(ser(c,age,sex)) for c in cs}; out=[]
    for a in range(a0,z1-L+1):
        g={c:s[a+L]-s[a] for c,s in S.items() if a in s and a+L in s}
        if len(g)<10: continue
        m=st.median(g.values())
        for c,v in g.items():
            prev=max([x for y,x in S[c].items() if y<a] or [S[c][a]]); rec=max(0,prev-S[c][a])
            out.append(dict(land=c,alter=age,geschlecht=sex,laenge=L,von=a,bis=a+L,start=S[c][a],ende=S[c][a+L],zuwachs=v,median=m,mehr=v-m,verlust_vorher=rec,netto=v-rec,n=len(g)))
    return out
def best(w,key='zuwachs',rev=True):
    b={}
    for r in w:
        if r['land'] not in b or (r[key]>b[r['land']][key])==rev and r[key]!=b[r['land']][key]: b[r['land']]=r
    return sorted(b.values(),key=lambda r:r[key],reverse=rev)
def show(t,rs,n=12):
    print('\n'+t)
    for r in rs[:n]: print(f"{r['land']} {r['von']}-{r['bis']} {r['start']:.1f}->{r['ende']:.1f}  +{r['zuwachs']:.2f}  Median {r['median']:.2f} (n={r['n']})  mehr {r['mehr']:+.2f}  Verlust vorher {r['verlust_vorher']:.2f} netto {r['netto']:.2f}")
if __name__=='__main__':
    print('Hauptliste',len(C),C); alle=[]
    for L in (10,15,20):
        for age,sex in (('Y65','B'),('Y65','M'),('Y65','F'),('Y60','B')):
            w=windows(age,sex,L); alle+=w
            if sex=='B': 
                show(f'== {age} {L} Jahre, größter Zuwachs',best(w),14)
                if age=='Y65': show(f'== {age} {L} J., größter Vorsprung vor dem Median',best(w,'mehr'),10); show(f'== {age} {L} J., kleinster Zuwachs',best(w,'zuwachs',False),10)
            else: show(f'== {age} {sex} {L} J.',best(w),6)
    csv.writer(open(f'{H}/fenster.csv','w')).writerows([list(alle[0])]+[[round(x,3) if isinstance(x,float) else x for x in r.values()] for r in alle])
    print('\n== Aufholeffekt: Korrelation Startwert/Zuwachs')
    for a,z in ((1971,1991),(1998,2018),(1991,2011)):
        w=[r for r in windows('Y65','B',z-a) if r['von']==a]
        print(a,z,len(w),round(st.correlation([r['start'] for r in w],[r['zuwachs'] for r in w]),2))
    print('\n== Mitte 1998 bis Mitte 2018 nach Geschlecht und Alter; e0 dazu')
    for c in C:
        f=lambda age,s,a,z:(lambda q:f"{q[z]-q[a]:.1f}" if a in q and z in q else '-')(smooth(ser(c,age,s)))
        print(c,'1998-2018 e65 M',f('Y65','M',1998,2018),'F',f('Y65','F',1998,2018),'e0 B',f('Y0','B',1998,2018),'| 2010-2018 e65 B',f('Y65','B',2010,2018),'| 1971-91 B',f('Y65','B',1971,1991))
    print('\n== Einzelwerte e65 M/F')
    for c in 'KOR JPN IRL DNK FIN EST CZE USA GBR DEU AUS FRA NLD'.split():
        print(c,' '.join(f"{y}:{D[(c,'Y65','M')].get(y,'-')}/{D[(c,'Y65','F')].get(y,'-')}" for y in (1960,1970,1980,1990,1995,2000,2005,2010,2015,2019,2021,2022,2023,2024)))
    # Gegenprobe
    e=json.load(open(f'{H}/eurostat_demo_mlexpec_65.json')); I=e['id'];Z=e['size'];dim=e['dimension']
    def eu(g,s,t):
        k=dict(freq=0,unit=0,sex=dim['sex']['category']['index'][s],age=0,geo=dim['geo']['category']['index'][g],time=dim['time']['category']['index'][str(t)]);n=0
        for i,z in zip(I,Z): n=n*z+k[i]
        return e['value'].get(str(n))
    print('\n== Gegenprobe Eurostat (M/F)')
    for g in 'IE DK FI EE CZ DE SI PT'.split(): print(g,[(t,eu(g,'M',t),eu(g,'F',t)) for t in (1990,1998,2000,2010,2018,2019,2023,2024)])
    O={}
    for r in csv.DictReader(open(f'{H}/owid_le_ages.csv')): O.setdefault(r['code'],{})[int(r['year'])]=float(r['life_expectancy__sex_total__age_65'] or 'nan')-65
    print('\n== Gegenprobe OWID/UN WPP, beide Geschlechter, 20-Jahres-Fenster')
    b=[]
    for c in C:
        s=smooth(O.get(c,{})); b.append(max((s[a+20]-s[a],c,a) for a in range(1971,1999)) if s else (0,c,0))
    print([(c,a,round(v,2)) for v,c,a in sorted(b,reverse=True)[:12]])
