"""Auswertung registrierter Studien gegen das Altern (ClinicalTrials.gov, API v2).
python3 -I trial-registry.py fetch            Rohdaten laden (max. 1 Anfrage/s)
python3 -I trial-registry.py run              Auswahl, Einteilung, Zahlen, CSV (Sekunden)
python3 -I trial-registry.py sample SEED N    Zufallsstichprobe zum Lesen
Keine Personendaten: Kontakt- und Leitungsfelder werden nicht abgefragt."""
import sys,re,json,time,csv,random,os,subprocess,statistics as st
from collections import Counter,defaultdict
HERE=os.path.dirname(os.path.abspath(__file__))
RAW=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'raw','studies.json')
API='https://clinicaltrials.gov/api/v2/studies'
FIELDS='NCTId,BriefTitle,OfficialTitle,Condition,Keyword,InterventionName,InterventionType,InterventionOtherName,PrimaryOutcome,SecondaryOutcomeMeasure,BriefSummary,OverallStatus,StartDate,PrimaryCompletionDate,CompletionDate,EnrollmentInfo,LocationCountry,HasResults,Phase,LeadSponsorClass,HealthyVolunteers,ReferencePMID,ReferenceType,DesignAllocation,MinimumAge'
QUERIES=[
 'AREA[Condition](aging OR ageing)','AREA[BriefTitle](aging OR ageing)','AREA[Keyword](aging OR ageing)',
 'longevity OR healthspan OR "health span" OR "healthy life span"',
 'AREA[BriefSummary](lifespan OR "life span")',
 'senolytic OR senolytics OR senotherapeutic OR senomorphic OR "cellular senescence" OR "senescent cells"',
 'dasatinib AND quercetin','fisetin',
 'geroscience OR gerotherapeutic OR geroprotector OR geroprotective OR "anti-aging" OR "anti-ageing" OR antiaging OR inflammaging',
 '"biological aging" OR "biological ageing" OR "biological age" OR "aging process" OR "hallmarks of aging"',
 '"epigenetic age" OR "epigenetic aging" OR "epigenetic clock" OR "DNA methylation age" OR GrimAge OR PhenoAge OR DunedinPACE',
 'AREA[InterventionName](sirolimus OR rapamycin OR everolimus) AND AREA[Condition](healthy OR aging OR longevity)',
 'AREA[InterventionName](metformin) AND AREA[Condition](healthy OR aging OR longevity)',
 'AREA[InterventionName]("nicotinamide riboside" OR "nicotinamide mononucleotide" OR NMN OR nicotinamide OR niacin OR NAD)',
 '("intermittent fasting" OR "time restricted eating" OR "caloric restriction" OR "fasting mimicking diet" OR fasting) AND AREA[Condition](healthy OR aging OR longevity)']
def fetch():
  os.makedirs(os.path.dirname(RAW),exist_ok=True); D={}
  for q in QUERIES:
    tok=None; n=0
    while True:
      a=['curl','-sS','-m','60','-G',API,'--data-urlencode','query.term='+q,'--data-urlencode','filter.advanced=AREA[StudyType]INTERVENTIONAL','--data-urlencode','fields='+FIELDS,'--data','pageSize=1000']
      if tok: a+=['--data-urlencode','pageToken='+tok]
      r=json.loads(subprocess.run(a,capture_output=True,check=True).stdout); time.sleep(1.1)
      for s in r['studies']: D[s['protocolSection']['identificationModule']['nctId']]=s; n+=1
      tok=r.get('nextPageToken')
      if not tok: break
    print(n,len(D),q[:70],flush=True)
  v=json.loads(subprocess.run(['curl','-sS',API.replace('studies','version')],capture_output=True).stdout)
  json.dump({'version':v,'studies':D},open(RAW,'w'))

R=lambda p:re.compile(p,re.I)
AG=r'ag(?:e)?ing'
GOAL=R(rf"geroscien|gerother|geroprotec|gerosuppress|health[- ]?span|healthy (?:life[- ]?span|longevity)|\blongevity\b|"
 rf"(?:extend|prolong|increas|lengthen|improv|enhanc)\w*(?: the| human| healthy| in)* ?life[- ]?span|life[- ]?span[- ]exten|"
 rf"(?:slow|delay|revers|retard|decelerat|attenuat|counteract|mitigat|combat|rejuvenat)\w*(?:[ -]\w+){{0,3}}[ -]{AG}\b(?![- ](?:related|associated|adult|population|people|individual|cataract|macul))|"
 rf"anti[- ]?{AG}|biological(?:ly)? {AG}|{AG} process|rate of {AG}|pace of {AG}|hallmarks? of {AG}|inflamm-?{AG}|rejuvenat|target\w* (?:\w+ )?{AG}\b(?![- ](?:related|associated|adult))")
SENO=R(r"senolytic|senotherap|senomorph|cell(?:ular)? senescence|senescent cell")
CLOCK=R(rf"epigenetic(?:ally)?[- ](?:\w+ )?(?:age\b|{AG}|clock)|biological age\b|methylation[- ](?:based )?(?:\w+ )?(?:age\b|{AG}|clock)|DNAm ?(?:\w+)?age|grim ?age|pheno ?age|dunedin|horvath|{AG} clock|biological clock|epigenetic rate|proteomic age|(?:brain|metabolic|immune|phenotypic|physiological|glycan|transcriptomic|organ) age\b(?! of)|age acceleration|TruAge|TruDiagnostic|epigenetic testing|biomarkers of age\b")
TELO=R(r"telomer(?!ase(?! length))")
COSM=R(rf"\bskin|\bfacial|\bface\b(?!-to| to)|wrinkl|photo-?{AG}|photodamage|\bdermat|\bcutaneous|\bhair|vagin|vulv|periorbital|eyelid|\blips?\b|\bneck\b|cosmetic|aesthetic|nasolabial|botulinum|filler|topical|\bserum: |repairing serum|\bcream\b")
WEAR=R(r"implant|restoration|crown|\bmolar|caries|ovar(?:y|ian)|\bdenture|prosthe|\bgraft|battery|catheter|fistula|\bstent|\bfillings?\b|composite resin|resin|fragrance|perfume|adhesive|\bdental|\bdenti|orthodon|feeding tube|gastrostomy|device longevity|veneer|sealant|aligner|retainer|platelet|red blood cell|erythrocyte|bleaching|hearing aid|\bblock\b|pulpotomy|\bpulp|teeth|tooth|zirconia|\blens|mosquito|vector|malaria|arthroplasty|\bknee|hip replacement|electrode|device longevity")
HEALTHYC=R(rf"^(?:.*\b(?:healthy|health(?:y)? volunteers?|{AG}|aged?|longevity|life ?span|health ?span|elderly|older adults?|old age|senescence|prevention|well-?being|lifestyle|normal volunteers?|fasting|intermittent fasting|time[- ]restricted (?:eating|feeding)|cal?oric restriction|calorie restriction|diet|nutrition\w*|metabolism|NAD\+?.*)\b.*)$")
DISEASE=R(r"disease|cancer|diabet|obes|overweight|syndrome|infect|carcinoma|tumou?r|failure|hypertens|disorder|depress|dementia|alzheimer|parkinson|pain|injur|arthritis|sarcopeni|osteopor|steatosis|dyslipid|cholesterol|insulin resistance|hiv|covid|sepsis|surgery|transplant|asthma|pregnan|fracture|stroke|anemia|macular|psorias|schizo|autis|ataxia|neuropath|sclerosis|\bCAD\b|anorexia|heart attack|migraine|lupus|colitis|epilep|glaucoma|cataract|impairment")
PK=R(r"bio-?equivalen|bio-?availab|bio-?study|pharmacokinetic|drug[- ]drug|interaction|\bPK\b|(?:fed|fasting|fasted) (?:and|&|or|,)? ?(?:fed|fasting|fasted)? ?(?:condition|state|stage|stud)|under (?:fed|fasting|fasted|non-fast)|relative bio|\d ?mg.*\bfast(?:ing|ed)\b|\bfast(?:ing|ed)\b.*\d ?mg|crossover.*tablets|tablets.*crossover|food[- ]effect|effect of food|fixed[- ]dose|\bFDC\b|extended[- ]release|modified release|-\d{4,}")
DRUG=R(r"rapamycin|sirolimus|everolimus|metformin|nicotinamide|\bNMN\b|\bNAD\b|NAD\+|niagen|\bMIB-626|\bniacin|nicotinic acid|intermittent(?:ly)? fast|time[- ]restrict|cal?oric[- ]restrict|calorie[- ](?:restrict|depriv)|caloric depriv|reducing intake of energy|energy restrict|fasting[- ]mimick|prolonged fast|water[- ]only|alternate[- ]day|periodic fast|therapeutic fast|long-term fast|\d+[- ]?(?:h|hours?|days?)\b.{0,8}fast|fasting day")
PROBE=R(r"liquid metformin|on (?:the )?.*metformin|metformin.*(?:probe|substrate|transporter|OCT)|psilocybin|cocktail|\b[A-Z]{2,5}-?\d{3,}\b.*metformin")
BROAD=R(rf"\b{AG}\b(?![- ](?:related|associated))")

SAFE=R(r"adverse|side effect|\bsafety|tolerab|tolerated|toxicit|\bAEs?\b|\bSAEs?\b|\bTEAE|dose[- ]limiting|hypoglyc\w+ (?:event|episode)")
NOTHARD=R(r"risk (?:score|factor|assess|index|percept|of fall)|fear of|falls? (?:efficacy|risk)|(?:estimated|predicted) (?:\w+ )?risk|cell (?:death|survival)|graft survival|self-efficacy|disease[- ]risk|knowledge|biomarker|framingham|severity|antibod|titer|immunogen")
HARD=R(r"mortality|\bdeaths?\b|\bdie[sd]?\b|surviv|life expectancy|hospitali[sz]|hospital admission|readmission|\bMACE\b|cardiovascular events?|myocardial infarct|(?:incidence|incident|occurrence|onset|diagnosis|development|new cases?|number|rate|event)s? (?:of |rate |in )*(?:\w+[ -]){0,4}(?:dementia|diabetes|cancer|stroke|fracture|falls?|infection|heart failure|disease|disability|cardiovascular|delirium|illness|frailty|influenza|covid|pneumonia|multimorbid|mci)|\bfalls?\b(?! asleep)|falls incidence|fractures?\b|disability[- ]free|dementia[- ]free|time to (?:first|event|death|disab)|persistent (?:physical )?disability|major mobility disability|\w+ incidence|incidence rate|nursing home|institutionali|multimorbidity|infection rate|respiratory (?:tract )?(?:infection|illness)|(?:incidence|risk) of (?:cancer|dementia|death|disease|fall)")
FUNC=R(rf"strength|\bpower\b|grip|gait|walk|\bSPPB\b|physical (?:performance|function|capacity|fitness)|functional (?:capacity|performance|fitness|mobility|status|independence|ability|abilities|outcome|test|reach)|mobility|balance (?:test|scale|score|confidence|performance|abilit|control|as)|\bbalance\b|postural|sway|chair|sit[- ]to[- ]stand|timed up|\bTUG\b|vo ?2|vo₂|oxygen (?:uptake|consumption)|aerobic (?:capacity|fitness|power)|cardio-?respiratory fitness|endurance|exercise (?:capacity|performance|tolerance)|cogniti|memory|executive function|attention|reaction time|processing speed|working memory|\bMMSE\b|\bMoCA\b|stroop|trail making|digit s|n-back|frailty|\bfrail\b|\bADL|activities of daily|daily living|disability|intrinsic capacity|1[- ]?RM|repetition maximum|torque|force\b|dual[- ]task|dexterity|learning|speech|hearing|visual acuity|contrast sensitivity|muscle function|motor (?:function|performance|skill|control)|agility|flexibility|range of motion|neuropsycholog|recall|fluency|intelligence|psychomotor|fatigab|time to (?:fatigue|exhaustion)|jump|stair|fitness|step test|WHODAS|barthel|discrimination|perform")
LAB=R(r"blood (?!pressure|flow)|bloods\b|serum|plasma|circulating|glucose|insulin|hba1c|a1c|glyc[ae]mi|HOMA|lipid|cholesterol|\bLDL|\bHDL|triglycerid|\bCRP\b|c-reactive|interleukin|\bIL-?\d|\bTNF|cytokine|inflammat|biomarker|marker|\bNAD\b|NAD\+|NADH|NMN|nicotinamide|metabolom|metabolite|proteom|transcriptom|gene expression|mrna|\bRNA|methylation|epigen|protein|hormone|testosterone|estradiol|cortisol|IGF|growth hormone|vitamin|25\(?OH|hydroxyvitamin|homocysteine|oxidative|antioxid|glutathione|\burin|biops|cells?\b|lymphocyte|leukocyte|neutrophil|monocyte|t-cell|antibod|titer|immun|senescen|p16|\bSASP\b|autophag|mitochondri|pharmacokinetic|\bAUC\b|\bCmax\b|concentration|bioavailab|amino acid|ketone|beta-hydroxy|creatinine|albumin|h[ae]moglobin|ferritin|microbio|f[ae]cal|stool|synthesis|enzym|BDNF|amyloid|\btau\b|neurofilament|osteocalcin|bone turnover|CTX|P1NP|\bDNA\b|leptin|adiponectin|uric|telomerase|micronucle|aquaporin|DNA damage|omega-3|fatty acid|residual disease|molecular modif|transcript|carotenoid|level of|levels|csf|cerebrospinal|saliva|t½|tmax|lactate")
CATS=['safety','clock','hard','function','lab','other']
def classify(m,d=''):
  """Eine Klasse pro Hauptendpunkt. Erst der Name, Beschreibung nur wenn der Name nichts hergibt."""
  if SAFE.search(m): return 'safety'
  if CLOCK.search(m) or TELO.search(m) or (re.search(rf'{AG}|epigen|methylation',m,re.I) and re.search('clock|epigenetic(?:al)? (?:biological )?age|biological age',d,re.I)): return 'clock'
  if HARD.search(m) and not NOTHARD.search(m): return 'hard'
  if FUNC.search(m): return 'function'
  if LAB.search(m): return 'lab'
  if OTHER.search(m): return 'other'
  c=[]; d=d[:300]   # Name sagt nichts: frühester Treffer in der Beschreibung
  for k,x in (('safety',SAFE),('clock',CLOCK),('clock',TELO),('hard',HARD),('function',FUNC),('lab',LAB),('other',OTHER)):
    z=x.search(d)
    if z and not(k=='hard' and NOTHARD.search(d)): c.append((z.start(),k))
  return min(c)[1] if c else 'other'
OTHER=R(r"weight|\bBMI\b|body (?:mass|composition|fat)|fat mass|lean (?:body )?mass|muscle (?:mass|thickness|volume|size|cross)|blood pressure|pulse wave|arterial stiffness|flow[- ]mediated|vascular|endothel|adheren|complian|feasib|recruit|retention|satisf|accept|quality of life|sleep|depress|anxiety|stress|mood|well-?being|pain|intake|consumption|MRI|imaging|\bEEG|brain|bone (?:mineral )?densit|\bBMD\b|heart rate|physical activity|energy expenditure|steps|\bskin|wrinkl|lonel|usage|usab|thickness|volume")

def date(x):
  x=(x or {}).get('date')
  if not x: return None
  p=[int(i) for i in x.split('-')]; return p[0]+(p[1]-.5)/12
def weeks(t):
  t=(t or '').lower(); W={'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'eight':8,'ten':10,'twelve':12}
  t=re.sub(r'\b('+'|'.join(W)+r')\b',lambda m:str(W[m[1]]),t); v=[]
  for a,u in re.findall(r'(\d+(?:\.\d+)?)[ -]*(day|week|wk|month|mo\b|year|yr|hour|min)',t): v.append(float(a)*{'day':1/7,'week':1,'wk':1,'month':4.345,'mo':4.345,'year':52.18,'yr':52.18,'hour':1/168,'min':0}[u])
  for u,a in re.findall(r'(day|week|month|year)s? (\d+(?:\.\d+)?)',t): v.append(float(a)*{'day':1/7,'week':1,'month':4.345,'year':52.18}[u])
  return max(v) if v else None
def row(n,s):
  p=s['protocolSection']; I=p['identificationModule']; C=p.get('conditionsModule',{}); S=p['statusModule']; D=p.get('designModule',{})
  ints=p.get('armsInterventionsModule',{}).get('interventions',[]); prim=p.get('outcomesModule',{}).get('primaryOutcomes',[])
  title=I.get('briefTitle','')+' . '+I.get('officialTitle',''); cond=C.get('conditions',[]); kw=C.get('keywords',[])
  iv=' ; '.join(i.get('name','')+' '+' '.join(i.get('otherNames',[])) for i in ints); po=' ; '.join(o.get('measure','') for o in prim)
  summ=p.get('descriptionModule',{}).get('briefSummary',''); head=' . '.join([title,' ; '.join(cond),' ; '.join(kw),iv,po]); full=head+' . '+summ
  rules=set()
  aginghead=bool(re.search(rf'\b{AG}\b|longevity|health ?span|older adults|elderly',head,re.I)); hl=len(head); ck=' ; '.join(cond+kw)
  for m in GOAL.finditer(full):
    ctx=full[max(0,m.start()-70):m.end()+70]
    if re.search('longevity|rejuven',m[0],re.I) and WEAR.search(ctx): continue
    if m.start()>=hl and not aginghead: continue                       # nur in der Kurzbeschreibung: Alter muss auch vorn stehen
    if m.start()>=hl and re.search('process|rejuvenat',m[0],re.I): continue   # Hintergrundfloskel
    if m[0].lower()=='longevity' and not re.search('longevity',ck,re.I) and any(DISEASE.search(c) for c in cond) and not re.search(rf'\b{AG}\b',head,re.I): continue
    rules.add('A'); break
  if SENO.search(head) or (SENO.search(summ) and aginghead) or re.search('senolytic|senotherap',summ,re.I) or (re.search('dasatinib',iv,re.I) and re.search('quercetin',iv,re.I)) or (re.search('fisetin',iv,re.I) and re.search(rf'{AG}|frail|elderly|older',head,re.I)): rules.add('B')
  if CLOCK.search(head) or re.search('epigenetic|DNAm|grimage|phenoage|dunedin',' '.join(m[0] for m in CLOCK.finditer(summ)),re.I): rules.add('C')
  drug=DRUG.search(title) or (DRUG.search(iv) and re.search(rf'\b{AG}\b|longevity',title+' '+ck,re.I))
  if drug and not PK.search(title+' '+iv) and not PROBE.search(title+' '+iv) and cond and not any(DISEASE.search(c) for c in cond) and any(HEALTHYC.search(c) for c in cond): rules.add('D')
  cosmetic=bool(COSM.search(title+' '+' '.join(cond))) and not rules&{'B','C'}
  wear=bool(WEAR.search(title+' '+' '.join(cond))) and rules<={'A'}
  broad=any(BROAD.search(c) for c in cond)
  cl=[classify(o.get('measure',''),o.get('description','')) for o in prim]
  sec=' ; '.join(o.get('measure','') for o in p.get('outcomesModule',{}).get('secondaryOutcomes',[]))
  t0,t1,t2=date(S.get('startDateStruct')),date(S.get('primaryCompletionDateStruct')),date(S.get('completionDateStruct'))
  e=D.get('enrollmentInfo',{}); w=[x for x in (weeks(o.get('timeFrame')) for o in prim) if x]
  return dict(nct=n,rules=''.join(sorted(rules)),cosmetic=cosmetic or wear,broad=broad,status=S['overallStatus'],start_year=int(t0) if t0 else '',primary_completion=S.get('primaryCompletionDateStruct',{}).get('date',''),completion=S.get('completionDateStruct',{}).get('date',''),
   length_months=round((t1-t0)*12) if t0 and t1 else '',outcome_weeks=round(max(w),1) if w else '',enrollment=e.get('count',''),enroll_type=e.get('type',''),countries='|'.join(sorted({l['country'] for l in p.get('contactsLocationsModule',{}).get('locations',[]) if l.get('country')})),
   phase='|'.join(D.get('phases',[])),randomized=D.get('designInfo',{}).get('allocation','')=='RANDOMIZED',sponsor=p.get('sponsorCollaboratorsModule',{}).get('leadSponsor',{}).get('class',''),n_primary=len(prim),first=cl[0] if cl else '',classes='|'.join(c for c in CATS if c in cl),
   clock_primary_age=any(CLOCK.search(o.get('measure','')+' '+o.get('description','')[:300]) for o in prim),telomere_primary=any(TELO.search(o.get('measure','')) for o in prim),clock_secondary=bool(CLOCK.search(sec) or TELO.search(sec)),hard_secondary=bool(HARD.search(sec) and not NOTHARD.search(sec)),
   has_results=s.get('hasResults',False),done=t2,_title=I.get('briefTitle',''),_cond=cond,_iv=iv,_prim=prim,_cl=cl,_refs=p.get('referencesModule',{}).get('references',[]),_summ=summ)
def load():
  J=json.load(open(RAW)); rows=[row(n,s) for n,s in sorted(J['studies'].items())]
  return J['version'],rows
def core(rows): return [r for r in rows if r['rules'] and not r['cosmetic'] and r['status']!='WITHDRAWN']
def med(v): v=[x for x in v if x not in('',None)]; q=st.quantiles(v,n=4); return f'{st.median(v):g} (Q1 {q[0]:g}, Q3 {q[2]:g}, n={len(v)})'
def pct(a,b): return f'{a}/{b} = {100*a/b:.1f} %' if b else '-'
def report(name,X,now):
  N=len(X); print(f'\n===== {name}: {N} Studien'); has=lambda r,c:c in r['classes'].split('|'); Y=[r for r in X if r['n_primary']]
  print('Regeln',Counter(c for r in X for c in r['rules'])); print('Teilnehmende',med([r['enrollment'] for r in X]),'Summe',sum(r['enrollment'] or 0 for r in X),'>=1000:',sum((r['enrollment'] or 0)>=1000 for r in X),'<50:',sum((r['enrollment'] or 0)<50 for r in X))
  print('Studienlaufzeit Monate',med([r['length_months'] for r in X])); print('Messzeitraum Wochen',med([r['outcome_weeks'] for r in X])); o=[r['outcome_weeks'] for r in X if r['outcome_weeks']!='']; print('  >=1 Jahr',pct(sum(x>=52 for x in o),len(o)),'>=3 Jahre',pct(sum(x>=156 for x in o),len(o)),'<=12 Wochen',pct(sum(x<=12.2 for x in o),len(o)))
  L=[r for r in X if r['countries']]; c=Counter(k for r in L for k in r['countries'].split('|')); print('Länder',len(c),'mit Ort',len(L),c.most_common(12)); print('Randomisiert',pct(sum(r['randomized'] for r in X),N),'Sponsor',Counter(r['sponsor'] for r in X).most_common(4))
  print('mit Hauptendpunkt',len(Y)); 
  for k in CATS: print(f'  {k:9} irgendein',pct(sum(has(r,k) for r in Y),len(Y)),'| erstgenannt',pct(sum(r['first']==k for r in Y),len(Y)))
  print('  nur lab/clock/other/safety',pct(sum(not(has(r,'hard') or has(r,'function')) for r in Y),len(Y))); print('  Uhr eng (ohne Telomer)',pct(sum(r['clock_primary_age'] for r in Y),len(Y)),'Telomer',pct(sum(r['telomere_primary'] for r in Y),len(Y)),'Uhr sekundär',pct(sum(r['clock_secondary'] for r in Y),len(Y)),'Uhr irgendwo',pct(sum(r['clock_secondary'] or has(r,'clock') for r in Y),len(Y)))
  print('  nur Telomer als Uhr',sum(has(r,'clock') and not r['clock_primary_age'] for r in Y),'| hart ODER Funktion',pct(sum(has(r,'hard') or has(r,'function') for r in Y),len(Y)),'| hart sekundär (Automatik)',pct(sum(r['hard_secondary'] for r in Y),len(Y)),'| Uhr UND Funktion/hart',sum(has(r,'clock') and (has(r,'function') or has(r,'hard')) for r in Y),'| Uhrstudien TN',med([r['enrollment'] for r in Y if has(r,'clock')]),'Funktion TN',med([r['enrollment'] for r in Y if has(r,'function')]))
  print('  hart: Teilnehmende',med([r['enrollment'] for r in Y if has(r,'hard')])); 
  B=defaultdict(list)
  for r in Y:
    if r['start_year']: y=r['start_year']; B['bis 2004' if y<2005 else f'{(y-2005)//5*5+2005}-{(y-2005)//5*5+2009}' if y<2025 else '2025+'].append(r)
  for k in sorted(B,key=lambda z:(z!='bis 2004',z)): v=B[k]; print(f'  {k}: n={len(v)} med.TN={st.median([r["enrollment"] or 0 for r in v]):g}',' '.join(f'{c}={100*sum(has(r,c) for r in v)/len(v):.0f}%' for c in CATS),f'uhr_irgendwo={100*sum(r["clock_secondary"] or has(r,"clock") for r in v)/len(v):.0f}%')
  print('Jahr',sorted(Counter(r['start_year'] for r in X if r['start_year']).items())[-16:]); print('Status',Counter(r['status'] for r in X).most_common())
  Z=[r for r in X if r['status']=='COMPLETED' and r['done'] and r['done']<=now-2]; nr=[r for r in Z if not r['has_results']]
  print('Abgeschlossen >=24 Mon.',len(Z),'ohne Registerergebnis',pct(len(nr),len(Z)),'| mit US-Ort',pct(sum('United States' in r['countries'] for r in nr),sum('United States' in r['countries'] for r in Z)),'| ohne US-Ort',pct(sum('United States' not in r['countries'] for r in nr),sum('United States' not in r['countries'] for r in Z)))
  print('  ohne Ergebnis: Teilnehmende Summe',sum(r['enrollment'] or 0 for r in nr)); u=[r for r in X if r['status']=='UNKNOWN']; print('Status unbekannt',pct(len(u),N)); return nr
def main():
  v,rows=load(); correct(rows); now=date({'date':v['dataTimestamp'][:10]}); print('Datenstand',v,'Kandidaten',len(rows)); h=[r for r in rows if r['rules']]
  print('Regeltreffer',len(h),'davon Kosmetik/Haltbarkeit',sum(r['cosmetic'] for r in h),'zurückgezogen',sum(r['status']=='WITHDRAWN' and not r['cosmetic'] for r in h)); X=core(rows); nr=report('KERN',X,now)
  report('WEIT',[r for r in rows if (r['rules'] or r['broad']) and not r['cosmetic'] and r['status']!='WITHDRAWN'],now)
  ids={r['nct'] for r in X}; allids={r['nct'] for r in rows}; print('\nBekannte Studien',{k:('Kern' if k in ids else 'Kandidat' if k in allids else 'FEHLT') for k in 'NCT04488601 NCT00427193 NCT01038583 NCT04375657 NCT01745263 NCT02432287 NCT04685590 NCT02308228 NCT03675724'.split()})
  random.seed(2026); print('PubMed-Stichprobe',' '.join(r['nct'] for r in random.sample(nr,20)))
  with open(HERE+'/trial-registry.csv','w',newline='') as f:
    K=[k for k in X[0] if k[0]!='_' and k!='done']; K.remove('cosmetic'); w=csv.DictWriter(f,K,extrasaction='ignore'); w.writeheader()
    w.writerows({k:(int(x) if isinstance(x,bool) else x) for k,x in r.items()} for r in rows if (r['rules'] or r['broad']) and not r['cosmetic'] and r['status']!='WITHDRAWN')
def sample(seed,n):
  X=core(load()[1]); 
  X=[r for r in X if r['nct'] not in DEV]
  random.seed(seed)
  for i,r in enumerate(random.sample(X,n),1):
    print(f"\n#{i} {r['nct']} [{r['rules']}] {r['_title'][:140]} | {'; '.join(r['_cond'])[:120]} | {r['_iv'][:110]}")
    for o,c in list(zip(r['_prim'],r['_cl']))[:6]: print(f"   {c:9}<- {o.get('measure','')[:150]} // {o.get('description','')[:110]}")
    if len(r['_prim'])>6: print('   +',Counter(r['_cl'][6:]))
# Handkorrektur nach Vollprüfung aller Treffer 'clock' und 'hard' (Startwertprüfung misst weiterhin die reine Automatik)
MANUAL={'NCT06191822':('-','clock','App-Funktionstest'),'NCT05508321':('-','clock','Diagnostik einer Telomerkrankheit'),
 'NCT06459310':('+','clock','Verbund mit DNA-Methylierungsalter'),'NCT06537232':('+','clock','DNA-Methylierung in Studie zu epigenetischem Alter'),
 'NCT07912164':('+','clock','Ansprechen = Senkung des epigenetischen Alters'),'NCT05156918':('+','clock','Blutabnahme für biologisches Alter')}
def correct(rows):
  for r in rows:
    if r['nct'] in MANUAL:
      sg,c,_=MANUAL[r['nct']]; k=set(r['classes'].split('|'))-{''}
      if sg=='+': k|={c}; r['clock_primary_age']=True; r['first']=c if len(r['_cl'])==1 else r['first']
      else: k-={c}; k|={'lab' if r['nct']=='NCT05508321' else 'other'}; r['first']='lab' if r['nct']=='NCT05508321' else r['first']; r['clock_primary_age']=r['telomere_primary']=False
      r['classes']='|'.join(x for x in CATS if x in k)
DEV=set('''NCT02767323 NCT06734468 NCT07871799 NCT01635114 NCT04149119 NCT02482519 NCT06249620 NCT07838974 NCT05865639 NCT06036355 NCT07222345 NCT05306249 NCT08003424 NCT03561844 NCT02132091 NCT06189430 NCT00935610 NCT05414292 NCT05715372 NCT06987890 NCT07871162 NCT07888595 NCT00090259 NCT07456449 NCT05838560 NCT04323566 NCT07574333 NCT03821857 NCT06889961 NCT02248064 NCT04796870 NCT00977418 NCT00757887 NCT00823381 NCT07219186 NCT06632899 NCT00281710 NCT05329376 NCT07419633 NCT03659318
NCT07794956 NCT07731438 NCT01745263 NCT02308228 NCT02241161 NCT05300984 NCT07692633 NCT03451006 NCT07302932 NCT07579845 NCT07000708 NCT07751640 NCT04962464 NCT04452916 NCT06696378 NCT04030871 NCT01243879 NCT06645847 NCT07060898 NCT03353597 NCT05678426 NCT06882096 NCT05500742 NCT07544420 NCT07275359 NCT07774000 NCT06224465 NCT05399966 NCT06445569 NCT05815732 NCT06185179 NCT04650217 NCT07993505 NCT07827651 NCT01126229 NCT05310123 NCT05913635 NCT05031598 NCT05424042 NCT05603455
NCT02953093 NCT05234203 NCT06448052 NCT06534450 NCT07144527 NCT02818439 NCT04325178 NCT06940297 NCT07048860 NCT06682767 NCT05873075 NCT07723339 NCT06794255 NCT06671301 NCT07494149 NCT07699367 NCT07676435 NCT06431932 NCT07596576 NCT07683286 NCT06871384 NCT05996042 NCT04488601 NCT00099138 NCT06998823 NCT02253056 NCT02874924 NCT04965948 NCT07938268 NCT02729220 NCT06059274 NCT00818545 NCT07937969 NCT07322406 NCT07300059 NCT05191056 NCT04209920 NCT05698654 NCT04668378 NCT05421546'''.split())  # bereits gelesene Übungsstudien
if __name__=='__main__':
  if sys.argv[1]=='fetch': fetch()
  elif sys.argv[1]=='sample': sample(int(sys.argv[2]),int(sys.argv[3]))
  else: main()
