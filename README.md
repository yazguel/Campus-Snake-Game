# Informatikprojekt 2 (IP2) "Snake"

**Institution:** Hochschule Düsseldorf (HSD), Fachbereich Medien
**Studiengang:** B. Sc. Medieninformatik
**Semester:** Wintersemester 2025/2026
**Betreuer:** Prof. Dr. Manfred Wojciechowski

---

## Projektgruppe 2

* **Treffzeit:** Donnerstag, 11:00 Uhr
* **Gruppenleiter:** Nilgün Kaya
* **Mitglieder:**
    * Levin Borgmeier
    * Nilgün Kaya
    * Yazgül Kaya
    * Felix Nienhaus
    * Nils Keller
    * Anh Nguyen

## Projektziel

Realisierung des webbasierten Spiels Snake. Das Projekt fokussiert sich auf die clientseitige Programmierung unter Verwendung von:

* HTML5-Canvas
* ECMAScript
* Einem geeigneten Canvas-Framework
* Dem MVC-Pattern

## Projektphasen

* **Phase 1:** Einarbeiten in die Grundlagen von HTML Canvas (Deadline: 13.10.2025)
* **Phase 2:** Gemeinsame Vorbereitung (Deadline: 27.10.2025)
* **Phase 3:** Umsetzung (Deadline: 12.01.2026)
* **Abgabe Dokumentation:** 05.01.2026
* **Prüfung (Referat):** 13.01.2026

## Meilensteine

* **Meilenstein 1** - Projektstruktur & Grundlogik
* **Meilenstein 2** - Spielobjekte & Darstellung
* **Meilenstein 3** - Usability & Erweiterungen
* **Meilenstein 4** - Tests & Fehlerbehebung
* **Meilenstein 5** - Abschluss

## Architektur

0. main.js: Hauptskript der Webseite, bindet Model - View - Controller zusammen

1. View: enthält MenueView, FoodView, SnakeView und kombiniert sie in View.js zum Malen. enthält zusätzlich style.css

2. Controller: 
    - ModelController: verwaltet Modelklassen zur Spielsteuerung
    - GameController: referenziert ModelController und enthält GameLoop/Spiellogik
    - MenueController: verwaltet Menüinterkationen

3. Model: enthält Leveldaten, Level Manager zur Datenextraktion, Food und Snake mit keinen Steuerungsmethoden
