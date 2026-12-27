#!/usr/bin/env python3
"""Lebenserwartung Deutschlands und der USA im Vergleich, eigene Auswertung offener Daten.
Aufruf: python3 -I country-gap.py [Datenordner] [--laden]
Quelle: ourworldindata.org/grapher/<name>.csv (csvType=full, useColumnShortNames=true), Abruf 2026-12-26.
Rohquellen: UN World Population Prospects 2024 (Lebenserwartung, Überleben bis 65; via OWID/Weltbank),
WHO Mortality Database, WHO Global Health Estimates 2021, WHO GHO (Tabak, Adipositas, Alkohol), OECD (Ausgaben).
Nur Standardbibliothek. Alles ökologisch: Länder sind die Einheit, Zusammenhänge sind keine Ursachen."""
import csv,os,sys,urllib.request,itertools,random
from statistics import mean,median
HERE=os.path.dirname(os.path.abspath(__file__))
args=[a for a in sys.argv[1:] if a!='--laden']
D=args[0] if args else os.path.join(HERE,'..','owid')
F=dict(m='remaining-life-expectancy-at-different-ages-males',f='remaining-life-expectancy-at-different-ages-females',
 t='remaining-life-expectancy-at-different-ages',sm='men-survival-to-age-65',sf='women-survival-to-age-65',
 cvd='cardiovascular-disease-death-rate-who-mdb',cvdghe='death-rate-from-cardiovascular-disease-age-standardized-ghe',
 ihd='death-rate-from-ischaemic-heart-disease-who-ghe-age-standardized',tob='share-of-adults-who-smoke',
 cig='sales-of-cigarettes-per-adult-per-day',alc='total-alcohol-consumption-per-capita-litres-of-pure-alcohol',
 obe='obesity-prevalence-adults-who-gho',exp='health-expenditure-and-financing-per-capita',gdp='total-healthcare-expenditure-gdp',
 drug='death-rates-from-drug-use-disorders-who',hom='homicide-rate-ghe',road='death-rate-from-road-accidents-ghe')
if '--laden' in sys.argv:
  os.makedirs(D,exist_ok=True)
  for n in F.values():
    r=urllib.request.Request(f'https://ourworldindata.org/grapher/{n}.csv?csvType=full&useColumnShortNames=true',headers={'User-Agent':'research-script'})
    open(os.path.join(D,n+'.csv'),'wb').write(urllib.request.urlopen(r,timeout=60).read())
def load(n,sub=None):
  out={}
  for r in csv.DictReader(open(os.path.join(D,F[n]+'.csv'),encoding='utf-8')):
    k=[c for c in r if c not in('entity','code','year','owid_region') and (sub is None or sub in c)][0]
    if r['code'] and r[k]!='': out[r['code'],int(r['year'])]=float(r[k])
  return out
e0={s:load(s,'age_0__') for s in 'mft'}; e65={s:load(s,'age_65__') for s in 'mft'}
l65={'m':load('sm'),'f':load('sf')}
X={k:load(k) for k in 'cvd cvdghe ihd tob cig alc obe exp gdp drug hom road'.split()}
SEL=dict(DEU='Deutschland',ESP='Spanien',CHE='Schweiz',ITA='Italien',FRA='Frankreich',JPN='Japan',USA='USA')
RICH='AUS AUT BEL CAN CHE DEU DNK ESP FIN FRA GBR GRC IRL ISR ITA JPN KOR NLD NOR NZL PRT SWE USA'.split()
WEST='AUT BEL CHE DNK ESP FIN FRA GBR GRC IRL ITA NLD NOR PRT SWE'.split()  # 15 westeurop. Länder ohne D
Y=[1990,1995,2000,2005,2010,2015,2019,2021,2023]; rows=[]
def add(teil,land,jahr,geschl,mass,wert,einheit): rows.append([teil,land,jahr,geschl,mass,round(wert,2),einheit])
G={'m':'Männer','f':'Frauen','t':'gesamt'}
print('== A1 Niveau und Abstand zu Deutschland (Jahre, positiv = Vergleichsland höher)')
for s in 'tmf':
  for lab,tab in(('LE Geburt',e0[s]),('LE 65',e65[s])):
    print(f'-- {G[s]} {lab}: D '+' '.join(f'{y}:{tab["DEU",y]:.2f}' for y in Y))
    for c in SEL:
      for y in Y: add('A1',SEL[c],y,G[s],lab,tab[c,y],'Jahre')
      if c!='DEU': print(f'   {SEL[c]:<11}'+' '.join(f'{tab[c,y]-tab["DEU",y]:+6.2f}' for y in Y))
    w=[mean(tab[c,y] for c in WEST)-tab['DEU',y] for y in Y]
    for y,v in zip(Y,w): add('A1','Mittel 15 westeurop. Länder minus D',y,G[s],'Abstand '+lab,v,'Jahre')
    print('   Mittel W15  '+' '.join(f'{v:+6.2f}' for v in w))
    r=[1+sum(tab[c,y]>tab['DEU',y] for c in WEST) for y in Y]; print('   Rang D von 16',r)
    r=[1+sum(tab[c,y]>tab['USA',y] for c in RICH if c!='USA') for y in Y]; print('   Rang USA von 23',r)
print('\n== A2 Zerlegung des Abstands: Sterben vor 65 / ab 65 (Arriaga, offenes Intervall, beide Richtungen gemittelt)')
def split(a,b,s,y):
  """Beitrag ab 65 zur Differenz e0(b)-e0(a)."""
  la,lb=l65[s][a,y]/100,l65[s][b,y]/100; d=e65[s][b,y]-e65[s][a,y]; tot=e0[s][b,y]-e0[s][a,y]
  # Tausch der Sterblichkeit ab 65: l65 des jeweils anderen Landes konstant -> l65*(delta e65); symmetrisch gemittelt
  old=(la+lb)/2*d; return tot,tot-old,old
for ref,others in(('DEU',[c for c in SEL if c!='DEU']),('USA',[c for c in SEL if c!='USA'])):
  for y in(1990,2005,2019,2023):
    for s in 'mf':
      o=[]
      for c in others:
        t,u,a=split(ref,c,s,y); o.append(f'{c} {t:+.2f} (<65 {u:+.2f}; 65+ {a:+.2f}; Anteil65+ {100*a/t:.0f}%)')
        add('A2',f'{SEL[c]} minus {SEL[ref]}',y,G[s],'Beitrag unter 65',u,'Jahre'); add('A2',f'{SEL[c]} minus {SEL[ref]}',y,G[s],'Beitrag ab 65',a,'Jahre')
      print(ref,y,G[s],' | '.join(o))
print('\n== A3 Gegenüberstellung (letzter gemeinsamer Stand)')
IND=[('tob',2000,'Tabak % 15+'),('tob',2020,'Tabak % 15+'),('cig',1980,'Zigaretten/Tag/Erw.'),('cig',2000,'Zigaretten/Tag/Erw.'),('alc',2019,'Alkohol l/Kopf 15+'),('obe',2019,'Adipositas % (altersstand.)'),
 ('exp',2019,'Ausgaben KKP-$ 2020 OECD'),('gdp',2019,'Ausgaben % BIP'),('cvd',1990,'HKK-Tod/100k WHO-MDB'),('cvd',2019,'HKK-Tod/100k WHO-MDB'),('cvdghe',2019,'HKK-Tod/100k GHE'),('ihd',2019,'KHK-Tod/100k GHE'),
 ('drug',2019,'Drogen-Tod/100k roh'),('hom',2019,'Tötungen/100k roh'),('road',2019,'Verkehr-Tod/100k roh')]
print(f'{"":32}'+''.join(f'{c:>8}' for c in SEL)+f'{"Med22":>9}{"RangD":>7}')
for k,y,lab in IND:
  v={c:X[k].get((c,y)) for c in RICH}; h=[x for x in v.values() if x is not None]
  if v['DEU'] is None: print(lab,y,'D fehlt');continue
  print(f'{lab+" "+str(y):32}'+''.join(f'{v[c]:8.1f}' if v[c] is not None else f'{"-":>8}' for c in SEL)+f'{median(h):9.1f}{1+sum(x>v["DEU"] for x in h):4d}/{len(h)}')
  for c in SEL:
    if v[c] is not None: add('A3',SEL[c],y,'gesamt',lab,v[c],'')
print('\n== A4 HKK-Sterberate (WHO-MDB): D als Vielfaches, Rückgang')
for c in list(SEL)+['DNK','NLD','GBR','AUT']:
  x=X['cvd']; a,b,e=x[c,1990],x[c,2010],x[c,2019]
  print(c,f'1990 {a:.0f} 2010 {b:.0f} 2019 {e:.0f} | Rückgang 1990-2019 {100*(1-e/a):.0f}% | 2010-19 {100*(1-e/b):.0f}% | D/Land 1990 {x["DEU",1990]/a:.2f} 2019 {x["DEU",2019]/e:.2f}')
  add('A4',c,2019,'gesamt','Deutschland geteilt durch Land, HKK-Sterberate',x["DEU",2019]/e,'Verhältnis'); add('A4',c,1990,'gesamt','Deutschland geteilt durch Land, HKK-Sterberate',x["DEU",1990]/a,'Verhältnis')
def r(a,b):
  ma,mb=mean(a),mean(b); return sum((p-ma)*(q-mb) for p,q in zip(a,b))/(sum((p-ma)**2 for p in a)*sum((q-mb)**2 for q in b))**.5
def ci(a,b):
  random.seed(1); n=len(a); o=[]
  while len(o)<4000:
    i=[random.randrange(n) for _ in range(n)]
    try:o.append(r([a[j] for j in i],[b[j] for j in i]))
    except ZeroDivisionError:pass
  o.sort(); return o[100],o[3899]
print('\n== A5 Korrelation mit Lebenserwartung 2019 (reiche Länder), mit und ohne USA; Bootstrap-95%')
for k,y,lab in IND:
  for s in 't':
    for name,cs in(('mit USA',RICH),('ohne USA',[c for c in RICH if c!='USA']),('ohne USA/JPN/KOR',[c for c in RICH if c not in('USA','JPN','KOR')])):
      cs=[c for c in cs if (c,y) in X[k]]
      if len(cs)<10: continue
      a=[X[k][c,y] for c in cs]; b=[e0[s][c,2019] for c in cs]; q=r(a,b); lo,hi=ci(a,b)
      print(f'{lab+" "+str(y):32}{name:17} n={len(cs)} r={q:+.2f} [{lo:+.2f}; {hi:+.2f}] R²={q*q:.2f}')
      add('A5',name,y,'gesamt','Korrelation mit LE 2019: '+lab,q,'r')
print('\n== A6 Veränderung 2000-2019: LE-Gewinn gegen Rückgang Tabak / HKK')
for k in('tob','cvdghe','obe'):
  for name,cs in(('mit USA',RICH),('ohne USA',[c for c in RICH if c!='USA'])):
    y2=2020 if k=='tob' else 2019  # Tabakschätzung liegt für 2019 nicht vor
    a=[X[k][c,y2]-X[k][c,2000] for c in cs]; b=[e0['t'][c,2019]-e0['t'][c,2000] for c in cs]; lo,hi=ci(a,b)
    print(k,name,f'n={len(cs)} r={r(a,b):+.2f} [{lo:+.2f}; {hi:+.2f}]'); add('A6',name,2019,'gesamt',f'Korrelation Veränderung 2000-2019 {k} mit LE-Gewinn',r(a,b),'r')
g=sorted(((e0['t'][c,2019]-e0['t'][c,2000],c) for c in RICH),reverse=True); print('LE-Gewinn 2000-2019:',' '.join(f'{c}{v:+.1f}' for v,c in g))
print('Tabak-Rückgang 2000-2020 D/ESP/CHE/USA/DNK/GBR:',[(c,round(X["tob"][c,2020]-X["tob"][c,2000],1)) for c in('DEU','ESP','CHE','USA','DNK','GBR')])
print('\n== A7 USA: Überleben bis 65 (%)')
for s in 'mf':
  for y in(1990,2019,2021,2023): print(G[s],y,' '.join(f'{c} {l65[s][c,y]:.1f}' for c in SEL)); [add('A7',SEL[c],y,G[s],'Überleben bis 65',l65[s][c,y],'%') for c in SEL]
print('Drogentod/100k USA/D:',{y:(X['drug']['USA',y],X['drug']['DEU',y]) for y in(2000,2010,2019,2021)})
print('\n== A8 Gegenprobe Dänemark/Niederlande/Österreich: HKK-Rate deutlich niedriger (DNK, NLD), Lebenserwartung kaum höher')
for c in('DNK','NLD','AUT','GBR'):
  print(c,'LE 2019 minus D:',{G[s]:round(e0[s][c,2019]-e0[s]['DEU',2019],2) for s in 'tmf'},'LE65:',round(e65['t'][c,2019]-e65['t']['DEU',2019],2),'HKK 2019',round(X['cvd'][c,2019]))
  for s in 'tmf': add('A8',c,2019,G[s],'LE Geburt minus Deutschland',e0[s][c,2019]-e0[s]['DEU',2019],'Jahre')
print('Gewinn LE 2000-2019 D',round(e0['t']['DEU',2019]-e0['t']['DEU',2000],2),'Mittel W15',round(mean(e0['t'][c,2019]-e0['t'][c,2000] for c in WEST),2))
with open(os.path.join(HERE,'country-gap.csv'),'w',newline='',encoding='utf-8') as fh:
  w=csv.writer(fh); w.writerow('teil land jahr geschlecht mass wert einheit'.split()); w.writerows(rows)
print(len(rows),'Zeilen')
