"""Rangliste: Was bringt wie viel Lebenszeit ab 50? Regeln in METHODE.md. Aufruf im Ordner: python3 rangliste.py
Nutzt lebenszeit.py (unveränderte Kopie), sterbetafel.csv, todesursachen.csv (Eurostat), brandtote_verkehr.csv (Destatis, von Hand übertragen).
Alle Werte: Unterschied der mittleren Restlebenszeit ab 50 in Monaten, Deutschland, Sterbetafel 2024."""
import csv, math, random
from lebenszeit import life, table, END
A0=50; h,e,top=table(); LN=math.log
# ---------- Anteil einer Ursache an allen Todesfällen je Altersgruppe ----------
C={}
for r in csv.DictReader(open('todesursachen.csv')):
    if r['alter']!='TOTAL': C[95 if 'GE' in r['alter'] else int(r['alter'][1:3])]={k:float(v) for k,v in r.items() if k not in('jahr','alter')}
grp=lambda x:min(95,5*(x//5))
def share(code): return lambda x:C[grp(x)][code]/C[grp(x)]['TOTAL']
T=lambda a,b=None:sum(v['TOTAL'] for k,v in C.items() if k>=a and (b is None or k<b))
brand,pkw,rad={},{},{}
for r in csv.DictReader(open('brandtote_verkehr.csv')):
    a=int(r['alter_von'])
    if r['brandtote_2025']: brand[a]=float(r['brandtote_2025'])
    if r['getoetete_pkw_2024']: pkw[a]=float(r['getoetete_pkw_2024']); rad[a]=float(r['getoetete_fahrrad_2024'])
def sh_brand(x):
    a=min(90,5*(x//5)); return brand[a]/(T(90) if a==90 else C[a]['TOTAL'])
def sh_strasse(d): return lambda x:(d[75]/T(75) if x>=75 else d[5*(x//5)]/C[5*(x//5)]['TOTAL'])
GRIPPE=175858*.9542/23/T(60)      # Übersterblichkeit je Saison ab 60 (39298083) geteilt durch Todesfälle ab 60 im Jahr 2023
sh_grippe=lambda x:GRIPPE if x>=60 else 0.0
# ---------- Rechenkern ----------
def hazard(z,beta,w):
    """Sterblichkeit mit Maßnahme. w=1 'bleibt', w=0 'lässt nach' (null mit 90)."""
    out=[0.0]*END
    for x in range(A0,END):
        s=max(0.0,min(1.0,(90-x)/(90-A0))); on=z.get('ab',A0)<=x<z.get('bis',END); rr=math.exp(beta*(w+(1-w)*s)) if on else 1.0
        base=h[x]*z.get('basis',1.0)
        if 'ursache' in z: q=h[x]*z['ursache'](x)*z.get('ukf',1.0); out[x]=base-q*(1-rr)
        else: out[x]=base*rr
    return out
def gain(z,beta,w): return 12*(life(hazard(z,beta,w),A0)-life(hazard(z,0.0,w),A0))
# ---------- Zeilen. art: V = Zufallsversuch, N = natürliches Experiment oder Zwillinge stützen die Ursache, B = nur Beobachtung ----------
# Lungenkrebs: Sterblichkeit stark Rauchender so angehoben, dass 55 bis 69 im Mittel 3,30 je 1000 Personenjahre (NELSON, Kontrollgruppe) herauskommen
LK=3.30/1000/(sum(h[x]*share('C33_C34')(x) for x in range(55,70))/15)
TB=.71 # mittlere Teilnahme in den Sigmoidoskopie-Versuchen (58 bis 84 %)
teil=lambda rr:1-(1-rr)/TB
Z=[
 dict(id='rauchstopp',name='Rauchstopp mit 50',art='V',rr=.50,lo=.47,hi=.63,basis=1.74,fuer='täglich Rauchende'),
 dict(id='alkohol',name='Sehr viel Alkohol (ab 65 g am Tag) aufgeben',art='N',rr=1/1.35,lo=1/1.47,hi=1/1.23,basis=1.3,fuer='etwa ab 5 Gläsern am Tag'),
 dict(id='mittelmeer',name='Mittelmeerkost-Programm',art='V',rr=.72,lo=.56,hi=.92,basis=1.5,fuer='erhöhtes Herzrisiko'),
 dict(id='blutdruck',name='Blutdruck um 10 mmHg senken',art='V',rr=.87,lo=.84,hi=.91,basis=1.2,fuer='Bluthochdruck'),
 dict(id='glp1',name='GLP-1-Mittel („Abnehmspritze“)',art='V',rr=.88,lo=.84,hi=.92,basis=2.0,fuer='Diabetes oder Herzkrankheit'),
 dict(id='salz',name='Kaliumsalz statt Kochsalz',art='V',rr=.88,lo=.82,hi=.93,basis=1.8,fuer='Schlaganfall oder Bluthochdruck, China, gesunde Nieren'),
 dict(id='ldl-hoch',name='LDL um 1 mmol/l senken, hohes Risiko',art='V',rr=.90,lo=.87,hi=.93,basis=2.0,fuer='Herzkrankheit oder hohes Risiko'),
 dict(id='ldl-niedrig',name='LDL um 1 mmol/l senken, keine Gefäßkrankheit',art='V',rr=.91,lo=.85,hi=.97,basis=.8,fuer='ohne Gefäßkrankheit'),
 dict(id='bewegung',name='Trainingsprogramm',art='V',rr=.93,lo=.83,hi=1.04,basis=1.2,fuer='Ältere, im Schnitt 74'),
 dict(id='isolation',name='Nicht sozial isoliert sein',art='B',rr=1/1.32,lo=1/1.39,hi=1/1.26,basis=1.2,fuer='sozial Isolierte'),
 dict(id='nuesse',name='Nüsse, 28 g am Tag',art='B',rr=.78,lo=.72,hi=.84,fuer='alle ohne Nussallergie'),
 dict(id='kraft',name='Krafttraining',art='B',rr=.85,lo=.79,hi=.93,basis=1.05,fuer='bisher ohne Krafttraining'),
 dict(id='einsamkeit',name='Sich nicht einsam fühlen',art='B',rr=1/1.14,lo=1/1.20,hi=1/1.08,basis=1.1,fuer='Einsame'),
 dict(id='schlaf',name='7 statt 5 Stunden Schlaf',art='B',rr=1/1.06**2,lo=1/1.07**2,hi=1/1.04**2,basis=1.1,fuer='Kurzschläfer'),
 dict(id='feinstaub',name='Feinstaub (PM2,5) um 5 µg/m³ senken',art='N',rr=1/1.053,lo=1/1.085,hi=1/1.021,fuer='alle'),
 dict(id='vitamin-d',name='Vitamin D als Kapsel',art='V',rr=.96,lo=.91,hi=1.02,fuer='ohne Mangelkrankheit'),
 dict(id='multivitamin',name='Multivitamin',art='V',rr=.98,lo=.94,hi=1.02,fuer='alle'),
 dict(id='lunge',name='Lungenkrebs-Früherkennung (CT)',art='V',rr=.79,lo=.72,hi=.87,basis=1.74,ursache=share('C33_C34'),ukf=LK,ab=52,bis=80,fuer='stark Rauchende'),
 dict(id='darm',name='Darmspiegelung',art='V',rr=teil(.80),lo=teil(.72),hi=teil(.88),ursache=share('C18-C21'),ab=55,fuer='alle ab 50'),
 dict(id='grippe',name='Jährliche Grippeimpfung ab 60',art='V',rr=.42,lo=.27,hi=.66,ursache=sh_grippe,ab=60,fuer='alle ab 60'),
 dict(id='gurt',name='Sicherheitsgurt',art='N',rr=.39,lo=.37,hi=.41,ursache=sh_strasse(pkw),ukf=1/(.98*.39+.02),fuer='wer sich sonst nicht anschnallt'),
 dict(id='helm',name='Fahrradhelm',art='B',rr=.66,lo=.50,hi=.80,ursache=sh_strasse(rad),ukf=1/.5/(.44*.66+.56),fuer='Radfahrende ohne Helm'),
 dict(id='rauchmelder',name='Rauchmelder',art='B',rr=.39,lo=.18,hi=.83,ursache=sh_brand,ukf=1/(.8*.39+.2),fuer='Wohnung ohne Melder'),
]
def f(v): return '%.1f'%v if abs(v)>=3 else '%.2f'%v
if __name__=='__main__':
    print('Restlebenszeit mit 50 Modell/amtlich',round(life(h,50),2),e[50],'| Lungenkrebs-Faktor stark Rauchende',round(LK,2),'| Grippeanteil ab 60 %.2f %%'%(100*GRIPPE))
    rows=[]
    for z in Z:
        b,bl,bh=LN(z['rr']),LN(z['lo']),LN(z['hi']); k=.5 if z['art']=='B' else 1.0
        r=dict(id=z['id'],name=z['name'],fuer=z['fuer'],art=z['art'],rr='%.2f'%z['rr'],rr_von='%.2f'%z['lo'],rr_bis='%.2f'%z['hi'],bleibt=gain(z,b,1),laesst_nach=gain(z,b,0),bleibt_halb=gain(z,b/2,1),laesst_nach_halb=gain(z,b/2,0))
        r['rangwert']=(gain(z,b*k,1)+gain(z,b*k,0))/2; r['von']=min(gain(z,bh,0),gain(z,bh,1)) ; r['bis']=gain(z,bl,1)
        if z['art']=='B': r['von']=min(0.0,r['von'])
        # Gegenprobe: Ausgangsrisiko auf Bevölkerungsschnitt
        z1={**z,'basis':1.0}; r['rangwert_basis1']=(gain(z1,b*k,1)+gain(z1,b*k,0))/2; r['_z']=z; rows.append(r)
    rows.sort(key=lambda r:-r['rangwert'])
    # ---------- Ziehungen ----------
    random.seed(2026); N=20000; W=[0,.25,.5,.75,1]
    for r in rows:
        z=r['_z']; m=(LN(z['rr'])); s=(LN(z['hi'])-LN(z['lo']))/3.92; lim=max(abs(m-4.5*s),abs(m+4.5*s)); G=[-lim+2*lim*i/40 for i in range(41)]
        tab=[[gain(z,g,w) for w in W] for g in G]; z['tab'],z['lim'],z['m'],z['s']=tab,lim,m,s
    def draw(z):
        b=random.gauss(z['m'],z['s']); w=random.random()*4
        if z['art']=='B': b*=random.random()
        u=(max(-z['lim'],min(z['lim'],b))+z['lim'])/(2*z['lim'])*40; i=min(39,int(u)); j=min(3,int(w)); a,c=u-i,w-j; t=z['tab']
        return (1-a)*((1-c)*t[i][j]+c*t[i][j+1])+a*((1-c)*t[i+1][j]+c*t[i+1][j+1])
    n=len(rows); D=[[draw(r['_z']) for r in rows] for _ in range(N)]; ranks=[[] for _ in rows]
    for d in D:
        for p,i in enumerate(sorted(range(n),key=lambda i:-d[i])): ranks[i].append(p+1)
    for i,r in enumerate(rows):
        q=sorted(ranks[i]); v=sorted(d[i] for d in D); r['platz']=i+1; r['platz_von'],r['platz_bis']=q[int(.05*N)],q[int(.95*N)]; r['zieh_5'],r['zieh_50'],r['zieh_95']=v[int(.05*N)],v[N//2],v[int(.95*N)]
    P=[[sum(d[i]>d[j] for d in D)/N for j in range(n)] for i in range(n)]
    cols=['platz','id','name','fuer','art','rr','rr_von','rr_bis','rangwert','laesst_nach','bleibt','laesst_nach_halb','bleibt_halb','von','bis','platz_von','platz_bis','zieh_5','zieh_50','zieh_95','rangwert_basis1']
    with open('rangliste.csv','w',newline='') as o:
        w=csv.writer(o); w.writerow(cols)
        for r in rows: w.writerow([('%.3f'%r[c] if isinstance(r[c],float) else r[c]) for c in cols])
    print('\nMonate ab 50\nPlatz | Zeile | Art | Rangwert | lässt nach / bleibt | halb: lässt nach / bleibt | Spanne | Platz 90 % | Basis 1')
    for r in rows: print(r['platz'],r['name'],r['art'],f(r['rangwert']),f(r['laesst_nach'])+' / '+f(r['bleibt']),f(r['laesst_nach_halb'])+' / '+f(r['bleibt_halb']),f(r['von'])+' bis '+f(r['bis']),'%d-%d'%(r['platz_von'],r['platz_bis']),f(r['rangwert_basis1']),sep=' | ')
    print('\nNachbarplätze: Anteil der Ziehungen mit gleicher Reihenfolge'); 
    for i in range(n-1): print('%s vor %s: %.0f %%'%(rows[i]['id'],rows[i+1]['id'],100*P[i][i+1]))
    print('Paare gesamt',n*(n-1)//2,'davon in mindestens 90 % gleich geordnet',sum(P[i][j]>=.9 for i in range(n) for j in range(i+1,n)))
    ix=[r['id'] for r in rows].index
    print('Ausgewählte Paare:',', '.join('%s vor %s %.0f %%'%(a,b,100*P[ix(a)][ix(b)]) for a in('blutdruck','ldl-hoch','salz','glp1') for b in('bewegung','kraft','nuesse','feinstaub','vitamin-d','multivitamin','lunge')))
    print('Rauchstopp auf Platz 1 in %.0f %% der Ziehungen'%(100*ranks[[r['id'] for r in rows].index('rauchstopp')].count(1)/N))
    # ---------- Durchschnitt gegen Einzelfall ----------
    print('\nDurchschnitt gegen Einzelfall (Wirkung bleibt)')
    def einzel(z,beta):
        a,b=hazard(z,0,1),hazard(z,beta,1); S=1.0; tote=jahre=0.0
        for x in range(A0,END):
            d=S*(a[x]-b[x])/a[x]*(1-math.exp(-a[x])); tote+=d; jahre+=d*life(b,x) if a[x]>b[x] else 0; S*=math.exp(-a[x])
        return tote,jahre
    for i in('darm','lunge','gurt','rauchmelder','helm','grippe'):
        z=next(z for z in Z if z['id']==i); t,j=einzel(z,LN(z['rr'])); print(i,'verhinderte Todesfälle je 1000: %.2f, gewonnene Jahre je verhindertem Todesfall: %.1f, Mittel aller: %.1f Tage (Kontrolle %.1f)'%(1000*t,j/t,365.25*j,30.44*gain(z,LN(z['rr']),1)))
    z=next(z for z in Z if z['id']=='ldl-niedrig'); a,b=hazard(z,0,1),hazard(z,LN(z['rr']),1)
    for J in(5,10,20): sa,sb=(math.exp(-sum(q[50:50+J])) for q in(a,b)); print('LDL ohne Gefäßkrankheit, nach %d Jahren tot je 1000: %.1f gegen %.1f'%(J,1000*(1-sa),1000*(1-sb)))
    # ---------- Vergleich mit Veröffentlichtem ----------
    print('\nBretthauer 2023: (1-RR) mal Nachbeobachtung gegen Fläche zwischen den Überlebenskurven, ab 60, deutsche Sterbetafel')
    for n_,rr,J in(('Sigmoidoskopie',.98,15),('Koloskopie',.99,10),('Lungen-CT',.97,10)):
        k=1.0 if n_!='Lungen-CT' else 1.74; ha=[x*k for x in h]; g=365.25*(life(ha,60,lambda x:rr,60+J)-life(ha,60,upto=60+J)); print(n_,'RR',rr,'Formel %.0f Tage, Fläche %.1f Tage'%((1-rr)*J*365.25,g))
    z=dict(ursache=share('C18-C21')); hb=[h[x]*(1-(.2*share('C18-C21')(x) if x>=60 else 0)) for x in range(END)]; print('Nur Darmkrebs, RR 0,80 ab 60, 15 Jahre: %.1f Tage'%(365.25*(life(hb,60,upto=75)-life(h,60,upto=75))),'verhinderte Darmkrebstote je 1000 %.2f'%(1000*.2*sum(h[x]*share('C18-C21')(x)*math.exp(-sum(h[60:x])) for x in range(60,75))))
    print('Microlives: 1 am Tag, ab 50 lebenslang: %.1f Monate'%(12*life(h,50)/48))
    print('Bewegung Kohorte RR 0,69 voll %.1f/%.1f, halb %.1f/%.1f Monate (lässt nach/bleibt)'%tuple(gain(dict(basis=1.2),b,w) for b in(LN(.69),LN(.69)/2) for w in(0,1)))
    print('Einsatz: SPRINT-Schätzung 2,9 Jahre entspräche HR %.2f'%next(r/1000 for r in range(999,1,-1) if gain(dict(basis=1.0),LN(r/1000),1)>=2.9*12))
    print('PM2,5 aus Huai-Fluss 0,64 Jahre je 10 µg PM10; Modell je 5 µg PM2,5: %.2f Jahre'%(gain(dict(),-LN(1.053),1)/12))
    print('EEA 26 vorzeitige Todesfälle je 100.000, Anteil %.1f %%, das wären %.1f Monate'%(100*26/(1032124/84.4e6*1e5),gain(dict(),LN(1-26/(1032124/84.4e6*1e5)),1)))
    print('Mittelmeer Sensitivität RR 0,84 (fettarm)',[round(gain(dict(basis=1.5),LN(.84),w),1) for w in(0,1)],' Rauchstopp Szenario fest 6 Jahre = 72 Monate')
    print('Trainingsprogramm in Studiendauer 2 Jahre, ab 74, RR .93: %.1f Tage'%(365.25*(life(h,74,lambda x:.93,76)-life(h,74,upto=76))))
    # ---------- Angriff: andere Annahmen, andere Reihenfolge ----------
    def order(key): return {z['id']:i+1 for i,z in enumerate(sorted(Z,key=lambda z:-key(z)))}
    def wert(z,k,ws=(0,1)): b=LN(z['rr'])*(k if z['art']=='B' else 1); return sum(gain(z,b,w) for w in ws)/len(ws)
    O={'halb':order(lambda z:wert(z,.5)),'voll echt':order(lambda z:wert(z,1)),'gar nicht echt':order(lambda z:wert(z,0)),'nur bleibt':order(lambda z:wert(z,.5,(1,))),'nur lässt nach':order(lambda z:wert(z,.5,(0,)))}
    print('\nPlatz je nach Annahme:',' | '.join(O)); 
    for r in rows: print(r['id'],*(o[r['id']] for o in O.values()),sep=' | ')
    g=lambda i,rr:tuple(round(gain(next(z for z in Z if z['id']==i),LN(rr),w),1) for w in(0,1))
    print('Dosis: Blutdruck 5 mmHg',g('blutdruck',.87**.5),'20 mmHg',g('blutdruck',.87**2),'LDL hoch 2 mmol/l',g('ldl-hoch',.81),'Alkohol, Zwillinge 1/2,24',g('alkohol',1/2.24))
    print('Zeit: 150 min Training je Woche ab 50 = %.1f Monate Lebenszeit, 45 min Kraft = %.1f'%tuple(m/60/24/7*life(h,50)*12 for m in(150,45)))
    print('Zufallsversuch Rauchstopp-Programm, HR 1/1,18, rechnerisch je zusätzlich Aufhörendem bei HR 1/1,02: %.2f'%(1-(1-1/1.02)/.163))
