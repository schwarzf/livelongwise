#!/usr/bin/env python3
"""Wann im Jahr sterben Menschen? Eigene Auswertung offener Daten für 13 europäische Länder.
Aufruf: python3 -I seasonal-mortality.py [Datenordner] [--laden]   (Ergebnis: seasonal-mortality.csv neben dem Skript)
Quellen, Abruf 2026-12-27: Eurostat demo_r_mwk_05 (Todesfälle je Woche und Alter), nrg_chdd_m (Heiz- und Kühlgradtage),
demo_pjan (Bevölkerung); Destatis Statistischer Bericht 12613 (Todesfälle je Tag); Our World in Data (WHO FluNet: Anteil
positiver Grippeproben; WHO: bestätigte Covid-Todesfälle). Nur Standardbibliothek. Fragen und Rechenwege wurden vor dem
Blick auf die Ergebnisse festgelegt (F1 bis F5); Zusätze danach heißen Z. Zusammenhänge sind keine Ursachen."""
import csv,json,math,os,random,re,sys,urllib.request,zipfile
from datetime import date,timedelta
from statistics import mean,median,stdev
HERE=os.path.dirname(os.path.abspath(__file__)); args=[a for a in sys.argv[1:] if a!='--laden']
D=args[0] if args else os.path.join(HERE,'seasonal-mortality-daten')
L=dict(DE='Deutschland',AT='Österreich',NL='Niederlande',PL='Polen',FR='Frankreich',SE='Schweden',FI='Finnland',NO='Norwegen',DK='Dänemark',IT='Italien',ES='Spanien',PT='Portugal',EL='Griechenland')
ISO=dict(DE='DEU',AT='AUT',NL='NLD',PL='POL',FR='FRA',SE='SWE',FI='FIN',NO='NOR',DK='DNK',IT='ITA',ES='ESP',PT='PRT',EL='GRC')
AGES={'TOTAL':None,'Y65-69':'65-74','Y70-74':'65-74','Y75-79':'75-84','Y80-84':'75-84','Y85-89':'85+','Y_GE90':'85+'}
ES_='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/'; OW='https://ourworldindata.org/grapher/'
DS='https://www.destatis.de/'
URL={'destatis_endg.xlsx':DS+'static/DE/dokumente/5126108209005_SB.xlsx',
 'destatis_akt.xlsx':DS+'DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Sterbefaelle-Lebenserwartung/Publikationen/Downloads-Sterbefaelle/statistischer-bericht-sterbefaelle-tage-wochen-monate-aktuell-5126109.xlsx?__blob=publicationFile',
 'flu.csv':OW+'influenza.csv?csvType=full&useColumnShortNames=true','covid.csv':OW+'weekly-covid-deaths.csv?csvType=full&useColumnShortNames=true',
 'hdd.json':ES_+'nrg_chdd_m?format=JSON&lang=EN&sinceTimePeriod=2010-01'+''.join('&geo='+c for c in L),
 'pop.json':ES_+'demo_pjan?format=JSON&lang=EN&sex=T&age=TOTAL&sinceTimePeriod=2010'+''.join('&geo='+c for c in L)}
for c in L: URL[f'w_{c}.json']=ES_+f'demo_r_mwk_05?format=JSON&lang=EN&geo={c}&sex=T&sinceTimePeriod=2010-W01'+''.join('&age='+a for a in AGES)
if '--laden' in sys.argv:
  os.makedirs(D,exist_ok=True)
  for n,u in URL.items():
    if not os.path.exists(os.path.join(D,n)):
      r=urllib.request.Request(u,headers={'User-Agent':'research-script'}); open(os.path.join(D,n),'wb').write(urllib.request.urlopen(r,timeout=120).read())
P=lambda n:os.path.join(D,n)
def js(n):
  """JSON-stat in {(Dimensionswerte...):Wert}"""
  j=json.load(open(P(n))); ids=j['id']; cats=[sorted(j['dimension'][i]['category']['index'],key=j['dimension'][i]['category']['index'].get) for i in ids]; out={}
  for k,v in j['value'].items():
    k=int(k); t=[]
    for c in reversed(cats): t.append(c[k%len(c)]); k//=len(c)
    out[tuple(reversed(t))]=v
  return ids,out
# --- Wochen: Schlüssel ist der Donnerstag der ISO-Woche
W={}
for c in L:
  ids,v=js(f'w_{c}.json'); ia,it=ids.index('age'),ids.index('time'); d={}
  for k,x in v.items():
    y,w=k[it].split('-W')
    try: th=date.fromisocalendar(int(y),int(w),4)
    except ValueError: continue
    r=d.setdefault(th,{g:0 for g in('alle','65-74','75-84','85+')}); g=AGES[k[ia]] or 'alle'; r[g]+=x
  ok=sorted(t for t in d if d[t]['alle']>0)[:-8]   # Meldeverzug: letzte 8 Wochen weg
  for t in ok: d[t]['<65']=d[t]['alle']-d[t]['65-74']-d[t]['75-84']-d[t]['85+']
  W[c]={t:d[t] for t in ok}
# Z0 Datenreparatur (nachträglich): Wochen am Jahreswechsel (51, 52, 53, 1, 2), die mehr als 25 % vom Median der vier Nachbarwochen
# abweichen, sind Zuordnungs- oder Meldefehler und werden durch diesen Median ersetzt; F5 lässt solche Winter aus.
FIX={}
for c in L:
  ts=list(W[c]); roh={t:dict(W[c][t]) for t in ts}
  for i,t in enumerate(ts):
    if t.isocalendar()[1] in(51,52,53,1,2):
      nb=[roh[ts[j]] for j in(i-2,i-1,i+1,i+2) if 0<=j<len(ts)]; m=median(n['alle'] for n in nb)
      if abs(roh[t]['alle']/m-1)>.25: FIX[c,t]=(roh[t]['alle'],m); W[c][t]={g:median(n[g] for n in nb) for g in roh[t]}
G=['alle','<65','65-74','75-84','85+']
ids,v=js('hdd.json'); HDD={(k[ids.index('indic_nrg')],k[ids.index('geo')],k[ids.index('time')]):x for k,x in v.items()}
ids,v=js('pop.json'); POP={(k[ids.index('geo')],int(k[ids.index('time')])):x for k,x in v.items()}
pop=lambda c,y:POP.get((c,y)) or POP[c,max(z for a,z in POP if a==c and z<=y)]
rev={b:a for a,b in ISO.items()}; FLU={}
for r in csv.DictReader(open(P('flu.csv'),encoding='utf-8')):
  if r['code'] in rev and r['pcnt_poscombined']: FLU[rev[r['code']],r['month']]=float(r['pcnt_poscombined'])
COV={}
for r in csv.DictReader(open(P('covid.csv'),encoding='utf-8')):
  if r['code'] in rev and r['weekly_deaths']: COV[rev[r['code']],date.fromisoformat(r['day'])]=float(r['weekly_deaths'])
rows=[]
def add(teil,land,gruppe,zeit,mass,wert,lo=None,hi=None,einheit=''):
  f=lambda x:'' if x is None else round(x,3 if abs(x)<10 else 1)
  rows.append([teil,L.get(land,land),gruppe,zeit,mass,f(wert),f(lo),f(hi),einheit])
T975={1:12.706,2:4.303,3:3.182,4:2.776,5:2.571,6:2.447,7:2.365,8:2.306,9:2.262,10:2.228,11:2.201,12:2.179,15:2.131,20:2.086,21:2.080,22:2.074,23:2.069,24:2.064,25:2.060}
def ci(x):
  if len(x)<2: return x[0],None,None
  n=len(x)-1; t=T975.get(n) or T975[max(k for k in T975 if k<=n)]; h=t*stdev(x)/math.sqrt(n+1); return mean(x),mean(x)-h,mean(x)+h
# --- F1
def block(c,g,a,b):
  """Mittel je Woche für Donnerstage in [a,b]; None wenn nicht vollständig vorhanden"""
  t=a+timedelta((3-a.weekday())%7); x=[]
  while t<=b:
    if t not in W[c]: return None
    x.append(W[c][t][g]); t+=timedelta(7)
  return x
def index(c,g,y):
  """Winter y-1/y: (Index in %, zusätzliche Todesfälle, Referenz je Woche)"""
  w=block(c,g,date(y-1,12,1),date(y,3,31)); a=block(c,g,date(y-1,8,1),date(y-1,11,30)); b=block(c,g,date(y,4,1),date(y,7,31))
  if not(w and a and b): return None
  ref=(mean(a)+mean(b))/2; return (mean(w)/ref-1)*100,sum(w)-ref*len(w),ref
def quiet(c,g,y):
  x=[W[c][t][g] for wk in range(20,41) for t in[date.fromisocalendar(y,wk,4)] if t in W[c]]
  return median(x) if len(x)>=12 else None
def load(c,g,y):
  """Winterlast Wochen 49-14 über ruhiger Basis (Mittel der Sommer y-1 und y): (Summe, Basis, Wochenwerte)"""
  a,b=quiet(c,g,y-1),quiet(c,g,y)
  if not a or not b: return None
  t=date.fromisocalendar(y-1,49,4); e=date.fromisocalendar(y,14,4); x={}
  while t<=e:
    if t not in W[c]: return None
    x[t]=W[c][t][g]-(a+b)/2; t+=timedelta(7)
  return sum(x.values()),(a+b)/2,x
WI=lambda y:f'{y-1}/{str(y)[2:]}'
PRE=range(2011,2020); PAN=range(2020,2023); POST=range(2023,2027); GEM=range(2016,2020)
IX={(c,g,y):i for c in L for g in G for y in range(2011,2027) if(i:=index(c,g,y))}
LO={(c,g,y):i for c in L for g in G for y in range(2011,2027) if(i:=load(c,g,y))}
hdd=lambda c,y:(lambda m:sum(m) if None not in m else None)([HDD.get(('HDD',c,k)) for k in(f'{y-1}-12',f'{y}-01',f'{y}-02',f'{y}-03')])
flu=lambda c,y:(lambda m:mean(m) if len(m)>=3 else None)([FLU[c,k] for k in(f'{y-1}-12',f'{y}-01',f'{y}-02',f'{y}-03') if(c,k) in FLU])
for (c,t),(x,m) in FIX.items():
  k=f'{t.isocalendar()[0]}-W{t.isocalendar()[1]:02d}'; add('Z0',c,'alle',k,'gelieferter Wert, ersetzt',x,einheit='Todesfälle'); add('Z0',c,'alle',k,'Ersatzwert',m,einheit='Todesfälle'); print('Z0 ersetzt',L[c],k,x,'->',m)
print('== F1 Winterindex in % (Dez-Mrz gegen Aug-Nov und Apr-Jul), Mittel und 95-%-Intervall über Winter')
for c in L:
  for per,ys in(('2010/11-2018/19',PRE),('2015/16-2018/19',GEM),('2022/23-2025/26',POST)):
    s=''
    for g in G:
      x=[IX[c,g,y][0] for y in ys if(c,g,y) in IX]
      if len(x)<2: continue
      m,a,b=ci(x); add('F1',c,g,per,'Winterindex',m,a,b,'%'); s+=f' {g}:{m:.1f} ({a:.1f};{b:.1f})'
      if g=='alle':
        r=[IX[c,g,y][1]/pop(c,y)*1e5 for y in ys if(c,g,y) in IX]; m2,a2,b2=ci(r); add('F1',c,g,per,'zusätzliche Wintertote je 100.000 Einwohner',m2,a2,b2,'je 100.000')
        n=ci([IX[c,g,y][1] for y in ys if(c,g,y) in IX]); add('F1',c,g,per,'zusätzliche Wintertote je Winter',*n,'Todesfälle'); s+=f' [{n[0]:.0f} Tote, {m2:.1f}/100T, n={len(x)}]'
    if s: print(f'{L[c]:<13}{per}{s}')
for c in L:
  for y in range(2011,2027):
    if(c,'alle',y) in IX:
      i=IX[c,'alle',y]; add('F1',c,'alle',WI(y),'Winterindex',i[0],einheit='%'); add('F1',c,'alle',WI(y),'zusätzliche Wintertote',i[1],einheit='Todesfälle')
      if flu(c,y) is not None: add('F1',c,'alle',WI(y),'Grippe-Index (positive Proben, Dez-Mrz)',flu(c,y),einheit='%')
      if hdd(c,y) is not None: add('F1',c,'alle',WI(y),'Heizgradtage Dez-Mrz',hdd(c,y),einheit='Kd')
print('DE je Winter:',' '.join(f'{WI(y)}:{IX["DE","alle",y][0]:.1f}%/{IX["DE","alle",y][1]:.0f}/Grippe {flu("DE",y) or -1:.0f}' for y in range(2011,2027)))
# Z3 (nachträglich): Anteil an allen Todesfällen von August bis Juli; Rechenbeispiel mit dem Winterindex Finnlands
for c in L:
  x=[IX[c,'alle',y][1]/sum(block(c,'alle',date(y-1,8,1),date(y,7,31)))*100 for y in PRE if(c,'alle',y) in IX]; add('Z3',c,'alle','2010/11-2018/19','zusätzliche Wintertote, Anteil an allen Todesfällen Aug-Jul',*ci(x),'%')
  if c=='DE': print('Z3 Anteil DE',ci(x))
# Jahresverlauf: Todesfälle je ISO-Woche, 100 = Jahresmittel, Vorpandemie
for c in L:
  for g in('alle','85+'):
    ys=[y for y in range(2010,2020) if all(date.fromisocalendar(y,w,4) in W[c] for w in range(1,53))]
    pr=[mean(W[c][date.fromisocalendar(y,w,4)][g]/mean(W[c][date.fromisocalendar(y,u,4)][g] for u in range(1,53)) for y in ys)*100 for w in range(1,53)]
    for w,p in enumerate(pr,1): add('Verlauf',c,g,f'W{w:02d}',f'Todesfälle je Woche, Jahresmittel=100, {ys[0]}-{ys[-1]}',p)
    if g=='alle': print(f'   {L[c]:<13} Höchste Woche {pr.index(max(pr))+1} ({max(pr):.0f}), niedrigste {pr.index(min(pr))+1} ({min(pr):.0f})')
# --- F2
def rank(x):
  s=sorted(x); return [s.index(v)+(s.count(v)-1)/2 for v in x]
def pear(x,y):
  a,b=mean(x),mean(y); return sum((p-a)*(q-b) for p,q in zip(x,y))/math.sqrt(sum((p-a)**2 for p in x)*sum((q-b)**2 for q in y))
def spear(x,y,n=20000):
  r=pear(rank(x),rank(y)); R=random.Random(1); z=y[:]; k=0
  for _ in range(n): R.shuffle(z); k+=abs(pear(rank(x),rank(z)))>=abs(r)-1e-9
  return r,(k+1)/(n+1)
gw={g:mean(mean(IX[c,g,y][2]/IX[c,'alle',y][2] for y in GEM) for c in L) for g in G[1:]}
def std(c,y): return sum(gw[g]*IX[c,g,y][0] for g in gw)/sum(gw.values())
for c in L:
  ys=[y for y in range(2012,2020) if(c,'alle',y) in IX]
  if c=='FI' or len(ys)<8: continue
  f=1-mean(std('FI',y) for y in ys)/mean(std(c,y) for y in ys); n=mean(IX[c,'alle',y][1] for y in ys)*f; add('Z3',c,'alle','2011/12-2018/19','weniger Wintertote je Winter, wenn der altersstandardisierte Index so niedrig wäre wie in Finnland',n,einheit='Todesfälle')
  if c in('DE','PT','ES'): print('Z3 wie Finnland',L[c],round(n),round(f*100),'%')
print('\n== F2 Winter-Paradox; gemeinsame Altersgewichte',{k:round(v,3) for k,v in gw.items()})
def paradox(cs,ys,lab,hy=None):
  h=[mean(hdd(c,y) for y in(hy or ys) if hdd(c,y)) for c in cs]
  M={'Winterindex':[mean(IX[c,'alle',y][0] for y in ys if(c,'alle',y) in IX) for c in cs],
   'Winterindex altersstandardisiert':[mean(std(c,y) for y in ys if(c,'alle',y) in IX) for c in cs],
   'Winterindex ab 85':[mean(IX[c,'85+',y][0] for y in ys if(c,'alle',y) in IX) for c in cs],
   'zusätzliche Wintertote je 100.000':[mean(IX[c,'alle',y][1]/pop(c,y)*1e5 for y in ys if(c,'alle',y) in IX) for c in cs],
   'Winterlast über ruhiger Basis in % der Basis':[mean(LO[c,'alle',y][0]/LO[c,'alle',y][1]/len(LO[c,'alle',y][2])*100 for y in ys if(c,'alle',y) in LO) for c in cs]}
  for k,x in M.items():
    r,p=spear(h,x); loo=[pear(rank(h[:i]+h[i+1:]),rank(x[:i]+x[i+1:])) for i in range(len(cs))]
    add('F2',f'{len(cs)} Länder',k,lab,'Spearman mit Heizgradtagen (Spanne beim Weglassen je eines Landes)',r,min(loo),max(loo)); add('F2',f'{len(cs)} Länder',k,lab,'p (Permutation)',p); print(f'{lab} n={len(cs)} {k}: rho={r:.2f} p={p:.3f} ohne je ein Land {min(loo):.2f} bis {max(loo):.2f}')
  for i,c in enumerate(cs):
    add('F2',c,'alle',lab,'Heizgradtage Dez-Mrz, Mittel',h[i],einheit='Kd')
    for k in M: add('F2',c,k,lab,'Mittel',M[k][i])
  for i in sorted(range(len(cs)),key=lambda i:-M['Winterindex altersstandardisiert'][i]): print(f'   {L[cs[i]]:<13} HGT {h[i]:.0f} '+' '.join(f'{M[k][i]:.1f}' for k in M))
paradox(list(L),GEM,'2015/16-2018/19')
paradox([c for c in L if(c,'alle',2012) in IX],range(2012,2020),'2011/12-2018/19')
paradox(list(L),POST,'2022/23-2025/26',range(2023,2026))
# --- F3
def solve(A,b):
  n=len(b); M=[r[:]+[v] for r,v in zip(A,b)]
  for i in range(n):
    p=max(range(i,n),key=lambda r:abs(M[r][i])); M[i],M[p]=M[p],M[i]
    for r in range(n):
      if r!=i: f=M[r][i]/M[i][i]; M[r]=[a-f*q for a,q in zip(M[r],M[i])]
  return [M[i][n]/M[i][i] for i in range(n)]
def ols(X,y):
  k=len(X[0]); return solve([[sum(r[i]*r[j] for r in X) for j in range(k)] for i in range(k)],[sum(r[i]*v for r,v in zip(X,y)) for i in range(k)])
def fe(dat):
  """dat: (Land, Grippe, HGT/1000, y); Länderkonstanten über Abziehen der Ländermittel. Gibt (b_Grippe, b_HGT, Mittel y, Mittel Grippe, Vorhersage bei Grippe 0)"""
  by={}
  for r in dat: by.setdefault(r[0],[]).append(r)
  X,Y=[],[]
  for r in by.values():
    m=[mean(q[i] for q in r) for i in(1,2,3)]
    for q in r: X.append([q[1]-m[0],q[2]-m[1]]); Y.append(q[3]-m[2])
  b=ols(X,Y); my=mean(mean(q[3] for q in r) for r in by.values()); mf=mean(mean(q[1] for q in r) for r in by.values()); return b[0],b[1],my,mf,my-b[0]*mf
def panel(ys,g='alle',cs=L,f=None):
  dat={y:[(c,flu(c,y),hdd(c,y)/1000,(f or (lambda c,y:IX[c,g,y][0]))(c,y)) for c in cs if(c,g,y) in IX and flu(c,y) is not None and hdd(c,y)] for y in ys}
  est=fe([r for y in ys for r in dat[y]]); R=random.Random(2); B=[]
  while len(B)<2000:
    s=[R.choice(list(ys)) for _ in ys]
    if len(set(s))<3: continue
    try: B.append(fe([r for y in s for r in dat[y]]))
    except ZeroDivisionError: pass
  return est,[(sorted(b[i] for b in B)[49],sorted(b[i] for b in B)[1949]) for i in range(5)],sum(map(len,dat.values()))
print('\n== F3 Grippe: Regression mit Länderkonstanten')
for g in G:
  e,q,n=panel(PRE,g)
  for i,k in enumerate(('Winterindex je 10 Punkte Grippe-Index','Winterindex je 1000 Heizgradtage','Winterindex Mittel','Grippe-Index Mittel','Winterindex vorhergesagt bei Grippe-Index 0')):
    s=10 if i==0 else 1; add('F3','13 Länder',g,'2010/11-2018/19',k,e[i]*s,q[i][0]*s,q[i][1]*s,f'n={n}')
  print(g,f'n={n} je 10 Punkte Grippe {e[0]*10:.2f} ({q[0][0]*10:.2f};{q[0][1]*10:.2f}); je 1000 HGT {e[1]:.2f} ({q[1][0]:.2f};{q[1][1]:.2f}); Mittel {e[2]:.1f}; bei Grippe 0: {e[4]:.1f} ({q[4][0]:.1f};{q[4][1]:.1f}); Grippe-Mittel {e[3]:.1f}')
def seg(c,y,a,b,g='alle'):
  """Mittel über Basis in % für ISO-Wochen a..b des Winters y (Wochen >=40 gehören zum Vorjahr)"""
  s,ba,x=LO[c,g,y]; z=[v for t,v in x.items() if a<=(t.isocalendar()[1] if t.year==y or t.isocalendar()[0]==y else t.isocalendar()[1]-60)<=b]; return mean(z)/ba*100
lo_,hi_,dl,dh=[],[],[],[]; print('Januarspitze (W1-6 über ruhiger Basis, %) im grippeärmsten und -stärksten Drittel; Dezember = W49-51')
for c in L:
  ys=sorted((y for y in PRE if(c,'alle',y) in LO and flu(c,y) is not None),key=lambda y:flu(c,y)); k=len(ys)//3
  if k<1: continue
  a,b=[mean(seg(c,y,1,6) for y in s) for s in(ys[:k],ys[-k:])]; d=[mean(seg(c,y,-11,-9) for y in s) for s in(ys[:k],ys[-k:])]; lo_.append(a); hi_.append(b); dl.append(d[0]); dh.append(d[1])
  add('F3',c,'grippearm: '+' '.join(WI(y) for y in sorted(ys[:k])),'2010/11-2018/19','Januarspitze W1-6',a,einheit='% über ruhiger Basis'); add('F3',c,'grippestark: '+' '.join(WI(y) for y in sorted(ys[-k:])),'2010/11-2018/19','Januarspitze W1-6',b,einheit='% über ruhiger Basis')
  print(f'   {L[c]:<13} arm {[WI(y) for y in ys[:k]]} {a:.1f} | stark {[WI(y) for y in ys[-k:]]} {b:.1f} | Dez {d[0]:.1f}/{d[1]:.1f}')
for k,x in(('grippearm',lo_),('grippestark',hi_),('Unterschied',[q-p for p,q in zip(lo_,hi_)])):
  m,a,b=ci(x); add('F3',f'Mittel {len(x)} Länder',k,'2010/11-2018/19','Januarspitze W1-6',m,a,b,'% über ruhiger Basis'); print('  ',k,f'{m:.1f} ({a:.1f};{b:.1f})')
for k,x in(('grippearm',dl),('grippestark',dh)):
  m,a,b=ci(x); add('F3',f'Mittel {len(x)} Länder',k,'2010/11-2018/19','Dezember W49-51',m,a,b,'% über ruhiger Basis'); print('   Dezember',k,f'{m:.1f} ({a:.1f};{b:.1f})')
print('Naturversuch 2020/21 (Winterlast W49-14 in % der ruhigen Basis; ohne bestätigte Covid-Tote)')
def covid(c,t):  # Summe der 7 Tage der ISO-Woche; Reihe ist rollende Wochensumme bis zum Tag
  return COV.get((c,t+timedelta(3)),0)
for c in L:
  pre=[LO[c,'alle',y] for y in PRE if(c,'alle',y) in LO]; m,a,b=ci([s/ba/len(x)*100 for s,ba,x in pre])
  for y in(2021,2022):
    s,ba,x=LO[c,'alle',y]; k=sum(covid(c,t) for t in x); net=(s-k)/ba/len(x)*100; tot=s/ba/len(x)*100
    add('F3',c,'alle',WI(y),'Winterlast gesamt',tot,einheit='% über ruhiger Basis'); add('F3',c,'alle',WI(y),'Winterlast ohne bestätigte Covid-Tote',net,einheit='% über ruhiger Basis'); add('F3',c,'alle',WI(y),'bestätigte Covid-Tote W49-14 in % der Basis',k/ba/len(x)*100,einheit='%')
    print(f'   {L[c]:<13}{WI(y)} gesamt {tot:5.1f} ohne Covid {net:5.1f} (Covid {k:.0f}) | Vorpandemie {m:.1f} ({a:.1f};{b:.1f}) kleinster {min(s/ba/len(x)*100 for s,ba,x in pre):.1f} | Grippe {flu(c,y)}')
  add('F3',c,'alle','2010/11-2018/19','Winterlast gesamt',m,a,b,'% über ruhiger Basis')
# Z1 (nachträglich): 2020/21 gegen die Sommer 2018 und 2019 statt 2020 und 2021; Kälte jenes Winters
print('Z1')
for c in('NO','FI','DK'):
  ba=(quiet(c,'alle',2018)+quiet(c,'alle',2019))/2; x=LO[c,'alle',2021][2]; n=len(x); tot=(sum(W[c][t]['alle'] for t in x)/n/ba-1)*100; net=tot-sum(covid(c,t) for t in x)/n/ba*100
  h=mean(hdd(c,y) for y in PRE); add('Z1',c,'alle','2020/21','Winterlast gesamt, Basis Sommer 2018/2019',tot,einheit='%'); add('Z1',c,'alle','2020/21','Winterlast ohne bestätigte Covid-Tote, Basis Sommer 2018/2019',net,einheit='%'); add('Z1',c,'alle','2020/21','Heizgradtage gegen Mittel 2010/11-2018/19',(hdd(c,2021)/h-1)*100,einheit='%')
  print(f'   {L[c]} gesamt {tot:.1f} ohne Covid {net:.1f}; Heizgradtage {hdd(c,2021):.0f} gegen {h:.0f}')
print('   Basis aus Trend der Sommer 2010-2019 fortgeschrieben, alle Winter auf derselben Linie')
M_=[]
for c in('NO','FI','DK'):
  yy=range(2010,2020); q=[quiet(c,'alle',y) for y in yy]; mx,my=mean(yy),mean(q); sl=sum((a-mx)*(b-my) for a,b in zip(yy,q))/sum((a-mx)**2 for a in yy); base=lambda y:my+sl*(y-.5-mx)
  P_=[(sum(W[c][t]['alle'] for t in LO[c,'alle',y][2])/len(LO[c,'alle',y][2])/base(y)-1)*100 for y in PRE]; x=LO[c,'alle',2021][2]; n=len(x)
  tot=(sum(W[c][t]['alle'] for t in x)/n/base(2021)-1)*100; net=tot-sum(covid(c,t) for t in x)/n/base(2021)*100; m,a,b=ci(P_); rk=sum(p<=tot for p in P_)+1; M_.append((tot,net,m))
  add('Z1',c,'alle','2020/21','Winterlast gesamt, Basis Sommertrend 2010-2019',tot,einheit='%'); add('Z1',c,'alle','2020/21','Winterlast ohne bestätigte Covid-Tote, Basis Sommertrend 2010-2019',net,einheit='%'); add('Z1',c,'alle','2010/11-2018/19','Winterlast gesamt, Basis Sommertrend 2010-2019',m,a,b,'%'); add('Z1',c,'alle','2010/11-2018/19','kleinste Winterlast, Basis Sommertrend 2010-2019',min(P_),einheit='%')
  print(f'   {L[c]} 2020/21 {tot:.1f} ohne Covid {net:.1f}; vorher {m:.1f} ({a:.1f};{b:.1f}), kleinster {min(P_):.1f}, Rang {rk} von 10')
for k,v in zip(('gesamt 2020/21','ohne bestätigte Covid-Tote 2020/21','gesamt 2010/11-2018/19'),map(mean,zip(*M_))): add('Z1','Mittel Norwegen, Finnland, Dänemark','alle','Basis Sommertrend 2010-2019','Winterlast '+k,v,einheit='%'); print('   Mittel',k,round(v,1))
for k in('Winterlast gesamt','Winterlast ohne bestätigte Covid-Tote'):
  v=[r[5] for r in rows if r[0]=='F3' and r[3]=='2020/21' and r[4]==k and r[1] in('Norwegen','Finnland','Dänemark')]; add('Z1','Mittel Norwegen, Finnland, Dänemark','alle','2020/21',k,mean(v),einheit='% über ruhiger Basis'); print('   Mittel',k,round(mean(v),1))
v=[r[5] for r in rows if r[0]=='F3' and r[3]=='2010/11-2018/19' and r[4]=='Winterlast gesamt' and r[1] in('Norwegen','Finnland','Dänemark')]; add('Z1','Mittel Norwegen, Finnland, Dänemark','alle','2010/11-2018/19','Winterlast gesamt',mean(v),einheit='% über ruhiger Basis'); print('   Mittel vorher',round(mean(v),1))
# --- F4
print('\n== F4 Hitze gegen Winter, dieselbe ruhige Basis')
for c in L:
  S={}; best=(0,date.min); wb=(0,date.min)
  for y in range(2010,2027):
    q=quiet(c,'alle',y)
    if not q: continue
    x={t:W[c][t]['alle']/q-1 for w in range(22,38) for t in[date.fromisocalendar(y,w,4)] if t in W[c]}
    f={t:v for t,v in x.items() if v>=.10}; S[y]=sum(v*q for v in f.values())
    if S[y] and y<2026:
      ms={t.strftime('%Y-%m') for t in f}; k=[HDD.get(('CDD',c,m),0)-mean(HDD.get(('CDD',c,f'{u}{m[4:]}'),0) for u in range(2010,2026)) for m in ms]; add('F4',c,'alle',str(y),'Kühlgradtage in den Monaten der Spitzen minus Mittel 2010-2025',mean(k),einheit='Kd')
    if S[y]: add('F4',c,'alle',str(y),'Sommerspitzen: Todesfälle über ruhiger Basis ('+' '.join(f'W{t.isocalendar()[1]}' for t in f)+')',S[y],einheit='Todesfälle')
    for t,v in x.items(): best=max(best,(v,t))
  for y in range(2011,2027):
    if(c,'alle',y) in LO and y not in PAN:
      s,ba,x=LO[c,'alle',y]
      for t,v in x.items(): wb=max(wb,(v/ba,t))
  for per,ys in(('2010/11-2018/19',PRE),('2022/23-2025/26',POST)):
    w=[LO[c,'alle',y][0] for y in ys if(c,'alle',y) in LO]; h=[S[y] for y in ys if y in S and(c,'alle',y) in LO]
    mw,mh=mean(w),mean(h); add('F4',c,'alle',per,'Winterlast W49-14 über ruhiger Basis je Winter',*ci(w),'Todesfälle'); add('F4',c,'alle',per,'Sommerspitzen je Sommer',*ci(h),'Todesfälle'); print(f'   {L[c]:<13}{per} Winterlast {mw:.0f} Sommerspitzen {mh:.0f} Verhältnis {mw/mh if mh else 0:.0f}')
  iw=lambda t:f'{t.isocalendar()[0]}-W{t.isocalendar()[1]:02d}'
  add('F4',c,'alle',iw(best[1]),'höchste Sommerwoche',best[0]*100,einheit='% über ruhiger Basis'); add('F4',c,'alle',iw(wb[1]),'höchste Winterwoche ohne 2019/20-2021/22',wb[0]*100,einheit='% über ruhiger Basis')
  print(f'      höchste Sommerwoche {iw(best[1])} +{best[0]*100:.0f}% | höchste Winterwoche {iw(wb[1])} +{wb[0]*100:.0f}% | Sommer', {y:round(v) for y,v in S.items() if v})
# Z2 (nachträglich): Hitze Ende Juni 2026 (Wochen 26 und 27) gegen ruhige Basis und gegen den Winter davor
print('Z2')
for c in L:
  for g in G:
    if(c,g,2026) not in LO: continue
    q=quiet(c,g,2026); e=[W[c][date.fromisocalendar(2026,w,4)][g]-q for w in(26,27)]
    add('Z2',c,g,'2026-W26 und W27','Todesfälle über ruhiger Basis',sum(e),einheit='Todesfälle'); add('Z2',c,g,'2026-W26 und W27','Todesfälle über ruhiger Basis',sum(e)/2/q*100,einheit='%'); add('Z2',c,g,'2025/26','Winterlast W49-14 über ruhiger Basis',LO[c,g,2026][0],einheit='Todesfälle')
    if g=='alle' or c=='DE': print(f'   {L[c]} {g} {sum(e):.0f} ({sum(e)/2/q*100:.0f} %), Winterlast 2025/26 {LO[c,g,2026][0]:.0f}')
# --- F5
def sheet(path,name):
  z=zipfile.ZipFile(path); w=z.read('xl/workbook.xml').decode(); rel=z.read('xl/_rels/workbook.xml.rels').decode()
  rid=re.search(r'<sheet [^>]*name="%s"[^>]*r:id="([^"]*)"'%name,w)[1]; t=[m for m in re.findall(r'<Relationship [^>]*>',rel) if f'Id="{rid}"' in m][0]; t=re.search('Target="([^"]*)"',t)[1]
  ss=[''.join(re.findall(r'<t[^>]*>([^<]*)</t>',s)) for s in re.findall(r'<si>(.*?)</si>',z.read('xl/sharedStrings.xml').decode(),re.S)]
  for r in re.findall(r'<row [^>]*?>(.*?)</row>',z.read('xl/'+t.lstrip('/').removeprefix('xl/')).decode(),re.S): yield [(ss[int(v)] if 't="s"' in a else v) for a,v in re.findall(r'<c ([^>]*[^/])>(?:<f>.*?</f>)?<v>([^<]*)</v>',r)]
DAY={}
for f,s in(('destatis_endg.xlsx','csv-12613-01'),('destatis_akt.xlsx','csv-12613-b01')):
  for r in sheet(P(f),s):
    if len(r)>6 and re.fullmatch(r'\d\d\.\d\d\.',r[5]) and re.fullmatch(r'\d+',r[6]): 
      try: DAY.setdefault(date(int(r[3]),int(r[5][3:5]),int(r[5][:2])),int(r[6]))
      except ValueError: pass
print('\n== F5 Feiertage, Tageswerte Deutschland',min(DAY),max(DAY),len(DAY))
FEN=[('18.-23.12.',-7,-2),('24.-26.12.',-1,1),('27.-30.12.',2,5),('31.12.-1.1.',6,7),('2.-8.1.',8,14)]   # Tage ab 25.12.
def fenster(y,shift=0,deg=3):
  """Abweichung in % je Fenster und je Tag für Winter ab Dezember y; shift verschiebt alles (Scheinprüfung)"""
  o=date(y,12,25); c=o+timedelta(shift); ds=[c+timedelta(k) for k in range(-40,53)]
  if any(d not in DAY for d in ds): return None
  echt={o+timedelta(k) for k in range(-7,15)}; X,Y=[],[]
  z=lambda d:[((d-c).days/40)**p for p in range(deg+1)]+[float(d.weekday()==k) for k in range(1,7)]
  for d in ds:
    if not -7<=(d-c).days<=14 and d not in echt: X.append(z(d)); Y.append(math.log(DAY[d]))
  b=ols(X,Y); res={k:math.log(DAY[c+timedelta(k)])-sum(p*q for p,q in zip(b,z(c+timedelta(k)))) for k in range(-7,15)}
  return res
WY=[y for y in range(2000,2026) if y not in(2020,2021)]
def tab(ys,shift=0,deg=3,lab='',teil='F5'):
  R=[r for y in ys if(r:=fenster(y,shift,deg))]; s=''
  for n,a,b in FEN:
    m,l,h=[(math.exp(v)-1)*100 for v in ci([mean(r[k] for k in range(a,b+1)) for r in R])]; add(teil,'DE',n,lab,'Abweichung vom Wintertrend',m,l,h,f'%, {len(R)} Winter'); s+=f' {n} {m:+.1f} ({l:+.1f};{h:+.1f})'
  print(f'{lab} n={len(R)}{s}'); return R
R=tab(WY,0,3,'2000/01-2025/26 ohne 2020/21, 2021/22')
for k in range(-7,15):
  m,l,h=[(math.exp(v)-1)*100 for v in ci([r[k] for r in R])]; add('F5','DE',(date(2001,12,25)+timedelta(k)).strftime('%d.%m.'),'2000/01-2025/26 ohne 2020/21, 2021/22','Abweichung vom Wintertrend je Tag',m,l,h,'%'); print(f'   {(date(2001,12,25)+timedelta(k)).strftime("%d.%m.")} {m:+.1f} ({l:+.1f};{h:+.1f})')
for s in(-35,-28,28,35): tab(WY,s,3,f'Scheinprüfung, {s:+d} Tage')
for d in(2,4): tab(WY,0,d,f'Empfindlichkeit: Trend Grad {d}')
tab(range(2000,2010),0,3,'2000/01-2009/10'); tab([y for y in WY if y>=2010],0,3,'2010/11-2025/26 ohne 2020/21, 2021/22')
extra=[sum(DAY[date(y,12,25)+timedelta(k)]*(1-math.exp(-r[k])) for k in range(-1,15)) for y in WY if(r:=fenster(y))]
add('F5','DE','24.12.-8.1.','2000/01-2025/26 ohne 2020/21, 2021/22','Todesfälle über Wintertrend',*ci(extra),'Todesfälle'); print('Summe 24.12.-8.1. über Trend',ci(extra))
print('Andere Länder, Wochenwerte')
for g in('alle','<65','85+'):
  al=[[],[]]
  for c in L:
    E=[[],[]]
    for y in range(2010,2026):
      if y in(2020,2021): continue
      x0=next(date(y,12,24)+timedelta(k) for k in range(7) if(date(y,12,24)+timedelta(k)).weekday()==3); ts=[x0+timedelta(7*k) for k in range(-7,8)]
      if any(t not in W[c] or(c,t) in FIX for t in ts): continue
      b=ols([[(k/7)**p for p in range(4)] for k in range(-7,8) if k not in(0,1)],[math.log(W[c][t][g]) for k,t in zip(range(-7,8),ts) if k not in(0,1)])
      for j in(0,1): E[j].append((math.log(W[c][ts[7+j]][g])-sum(b[p]*(j/7)**p for p in range(4)))*100)
    for j,n in enumerate(('Woche mit Donnerstag 24.-30.12.','Woche mit Donnerstag 31.12.-6.1.')):
      m,l,h=ci(E[j]); al[j].append(m); add('F5',c,g,'2010/11-2025/26 ohne 2020/21, 2021/22',n+', Abweichung vom Trend',m,l,h,f'%, {len(E[j])} Winter')
    if g=='alle': print(f'   {L[c]:<13}'+' '.join('%+.1f (%+.1f;%+.1f)'%ci(E[j]) for j in(0,1)),len(E[0]))
  for j in(0,1): m,l,h=ci(al[j]); add('F5','Mittel 13 Länder',g,'2010/11-2025/26 ohne 2020/21, 2021/22',('Weihnachtswoche','Neujahrswoche')[j]+', Abweichung vom Trend',m,l,h,'%'); print('   Mittel',g,('Weihnachten','Neujahr')[j],f'{m:+.1f} ({l:+.1f};{h:+.1f})')
with open(os.path.join(HERE,'seasonal-mortality.csv'),'w',newline='',encoding='utf-8') as f:
  w=csv.writer(f); w.writerow('teil land gruppe zeit mass wert unten oben einheit'.split()); w.writerows(rows)
print(len(rows),'Zeilen')
print('Tageswerte 15.6.-12.7.2026',[DAY[date(2026,6,15)+timedelta(k)] for k in range(28)])
