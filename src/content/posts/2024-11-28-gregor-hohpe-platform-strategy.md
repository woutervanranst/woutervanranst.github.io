---
title: 'Gregor Hohpe - Platform Strategy'
date: 2024-11-28 07:30:00
permalink: /gregor-hohpe-platform-strategy/
subtitle: 'Zeven delen over wat platformen zijn, waarom ze een product zijn en geen IT-project, en hoe je ze bouwt en organiseert.'
topic: architecture
lang: nl
---

*Dit artikel verscheen oorspronkelijk in een interne nieuwsbrief.*

![](/assets/posts/gregor-hohpe-platform-strategy/image.png)

> *Excessive complexity is nature's punishment for organizations that are unable to make decisions.*

Gregor Hohpe, behoeft de man nog een introductie? Hij is onder meer bekend van boeken als 'Cloud Strategy' en 'The Architect Elevator', en van zijn talk 'Thinking like an architect'.

Gregor is een autoriteit op gebied van architectuur, werkte voor Google Cloud en AWS (ik kan enkel maar veronderstellen dat hij de beste voor laatst houdt 😉) en geeft regelmatig inspirerende talks.

Zijn laatste boek, 'Platform Strategy', verduidelijkt het overgehypte 'platform all the things' en legt stap voor stap (en met de nodige frameworks) uit wat platformen zijn en hoe ze te gebruiken in een (modern?) bedrijf. Net daarom vind ik het de moeite waard om te lezen, voor iedereen die van ver of van dicht in aanraking komt met platform engineering, platform architectuur of IT strategie.

1. **Part I: Understanding Platforms** Wat zijn platformen en waarom zijn ze belangrijk in de huidige (enterprise) IT omgevingen: het zijn ecosystemen die waarde creëren door gebruikers, ontwikkelaars en bedrijven met elkaar te verbinden.
2. **Part II: A Strategy for Platforms** Wat moet een goede platform strategie omvatten? Vertrekkende van de business-strategie en wat business en IT willen bereiken met een platform, bevat die vooral wat we NIET gaan doen, zodat alle neuzen in dezelfde richting staan (voelen jullie de ongemakkelijke discussies ook al komen? 🙂).
3. **Part III: In-House Platforms** gaat over het ontwerpen en ontwikkelen van *interne* platformen, vaak een eerste stap richting een extern platform. Aspecten zoals developer productivity, compliance en vendor lock-in vermijden krijgen een eervolle vermelding als drijvende kracht. Een van de moeilijkere aspecten is het 'om'denken dat een platform geen typisch IT project is (waar interne IT al veel ervaring mee heeft): een platform is een product dat flexibel moet zijn en dus verschillende dingen moet kunnen, een [custom dev] project moet maar 1 ding kunnen.
4. **Part IV: Designing Platforms** bespreekt hoe je een goed platform ontwikkelt dat niet alleen functioneel, maar ook aanpasbaar en gebruiksvriendelijk is. Uiteraard hoort daar een framework bij om de keuzes tegen te evalueren ("The 7 Cs of Platform Quality"): consistentie, compleetheid en nog een aantal andere woorden die met een C beginnen. Hij bespreekt uitvoerig het belang van goede abstracties (een van mijn favoriete quotes *"If software engineers had named the car, it'd be called* `PistonCrankShaftGearWheelAssembly` *"* #namingthingsishard) met een knipoog naar [The Law of Leaky Abstractions van Joel Spolsky](https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/).
5. **Part V: Implementing Platforms** verschuift naar het praktische aspect en de operationele lagen die eraan te pas komen: de 'management plane' (de admin interface), de 'control plane' (die alles orkestreert achter de schermen) en de 'service plane' (de effectieve diensten die het platform aanbiedt). Ook de afwegingen tussen single-tenancy en multi-tenancy en hoe je dit kan bereiken wordt besproken. Tot slot herhaalt hij dat het effectieve succes van een (intern) platform sterk afhangt van de integratie met de organisatorische processen en de gebruiksvriendelijkheid ervan. Met andere woorden wie Part II heeft overgeslagen is eraan voor de moeite.
6. **Part VI: Growing Platforms** Een platform is nooit 'af' en zal blijven evolueren in drie dimensies: adoptie, features en volledigheid van die features. Dit deel gaat over hoe een weloverwogen roadmap te maken en te blijven maken, rekening houdend met de evolutie van de markt en de verzuchtingen van de gebruikers ervan.
7. **Part VII: Organizing for Platforms** gaat tot slot over hoe organisaties zich moeten organiseren voor succesvolle platformimplementaties. In de volledige geest van Team Topologies en [Inverse Conway](https://www.thoughtworks.com/insights/blog/customer-experience/inverse-conway-maneuver-product-development-teams) moet een succesvol platformteam zich organiseren als een bedrijf-binnen-een-bedrijf: naast technische vaardigheden is ook marketing (voor adoptie), productontwikkeling (roadmap), operations (support), HR (talent) en finance (investeringen en kosten) nodig.
