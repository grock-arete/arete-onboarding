import { useState, useEffect, useCallback, useMemo } from "react";

// ─── MASTER TASK TEMPLATE (from Arete Onboarding Project Plan) ────────────────
const TASK_TEMPLATES = [{"stage":"1. Onboarding Kick-Off","workstream":"01. Foundational Build","phase":"Kickoff and Initial Setup","impact":"2. Medium","category":"Configuration and Table Build","duration":10,"task":"Give Visualutions team Admin access to client workspace","dateModel":"Client Kick Off","daysOffset":-15},{"stage":"1. Onboarding Kick-Off","workstream":"01. Foundational Build","phase":"Project Kick Off","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Scope Verification & Data Gathering Call","dateModel":"Client Kick Off","daysOffset":-20},{"stage":"1. Onboarding Kick-Off","workstream":"01. Foundational Build","phase":"Project Kick Off","impact":"1. High","category":"Configuration and Table Build","duration":2,"task":"Confirm Vis Data Conversion Paperwork Complete","dateModel":"Client Kick Off","daysOffset":-23},{"stage":"1. Onboarding Kick-Off","workstream":"01. Foundational Build","phase":"Project Kick Off","impact":"1. High","category":"Configuration and Table Build","duration":1,"task":"Create Client Workspace in Smartsheet","dateModel":"Client Kick Off","daysOffset":-20},{"stage":"1. Onboarding Kick-Off","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Data Management","duration":10,"task":"Complete Migration Scoping Guide (patient, clinicals, appointment )","dateModel":"Go Live","daysOffset":80},{"stage":"1. Onboarding Kick-Off","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Data Management","duration":10,"task":"Submit case for Fee Schedule Import(s)","dateModel":"Client Kick Off","daysOffset":10},{"stage":"1. Onboarding Kick-Off","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Data Management","duration":5,"task":"Complete Data Imports Integration Request","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"2. Medium","category":"Data Management","duration":10,"task":"Submit case for Employer Import(s)","dateModel":"Client Kick Off","daysOffset":10},{"stage":"1. Onboarding Kick-Off","workstream":"Executive Steering Committee (ESC)","phase":"Project Kick Off","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Identify TIN structure","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"Executive Steering Committee (ESC)","phase":"Project Kick Off","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Initial Scoping OSM engagement complete","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"Executive Steering Committee (ESC)","phase":"Project Kick Off","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Scope Verification Meeting","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"Integrations","phase":"Interfaces","impact":"3. Low","category":"Integration","duration":9,"task":"Request API Connection","dateModel":"Client Kick Off","daysOffset":-2},{"stage":"1. Onboarding Kick-Off","workstream":"Integrations","phase":"Project Kick Off","impact":"1. High","category":"Integration","duration":2,"task":"Refresh athenaOne Preview & share Preview ID with Visualutions Project Manager","dateModel":"Client Kick Off","daysOffset":-3},{"stage":"1. Onboarding Kick-Off","workstream":"Integrations","phase":"Project Kick Off","impact":"2. Medium","category":"Integration","duration":10,"task":"IPM creates IR for net new Interfaces","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"Organizational Readiness","phase":"Advanced Services","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Schedule/Conduct Adv Services Kickoff call","dateModel":"Client Kick Off","daysOffset":-5},{"stage":"1. Onboarding Kick-Off","workstream":"Organizational Readiness","phase":"Advanced Services","impact":"2. Medium","category":"Org Readiness and Change Management","duration":5,"task":"Determine Clients Backlog Service Tier","dateModel":"Client Kick Off","daysOffset":-5},{"stage":"1. Onboarding Kick-Off","workstream":"Organizational Readiness","phase":"Advanced Services","impact":"2. Medium","category":"Org Readiness and Change Management","duration":5,"task":"Determine Go Live Slot Availability","dateModel":"Client Kick Off","daysOffset":5},{"stage":"1. Onboarding Kick-Off","workstream":"Organizational Readiness","phase":"Go-Live Preparation","impact":"1. High","category":"Training/ Go Live Readiness","duration":10,"task":"Submit resource request for go-live support","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"Project Management Committee (PMC)","phase":"Project Kick Off","impact":"1. High","category":"Configuration and Table Build","duration":10,"task":"Align client settings (Collector, Clinicals and Communicator) in new tablespace","dateModel":"Client Kick Off","daysOffset":5},{"stage":"1. Onboarding Kick-Off","workstream":"Project Management Committee (PMC)","phase":"Project Kick Off","impact":"1. High","category":"Configuration and Table Build","duration":10,"task":"Create tablespace","dateModel":"Client Kick Off","daysOffset":-5},{"stage":"1. Onboarding Kick-Off","workstream":"Project Management Committee (PMC)","phase":"Project Kick Off","impact":"1. High","category":"Configuration and Table Build","duration":2,"task":"Confirm athenaOne Tablespace is Setup","dateModel":"Client Kick Off","daysOffset":-3},{"stage":"1. Onboarding Kick-Off","workstream":"Project Management Committee (PMC)","phase":"Project Kick Off","impact":"1. High","category":"Org Readiness and Change Management","duration":10,"task":"Planning Meeting","dateModel":"Client Kick Off","daysOffset":-5},{"stage":"1. Onboarding Kick-Off","workstream":"Training","phase":"End User Training","impact":"1. High","category":"Training/ Go Live Readiness","duration":10,"task":"Submit resource request for end user training","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"General","phase":"Kickoff and Initial Setup","impact":"1. High","category":"Configuration and Table Build","duration":10,"task":"Set up Pop Health Infrastructure and client tablespace","dateModel":"Go Live","daysOffset":60},{"stage":"1. Onboarding Kick-Off","workstream":"General","phase":"Kickoff and Initial Setup","impact":"1. High","category":"Data Management","duration":1,"task":"Scope/Confirm Go Live Requirements","dateModel":"Client Kick Off","daysOffset":0},{"stage":"1. Onboarding Kick-Off","workstream":"General","phase":"Kickoff and Initial Setup","impact":"1. High","category":"Org Readiness and Change Management","duration":1,"task":"Conduct External Kickoff Call","dateModel":"Client Kick Off","daysOffset":0},{"stage":"2. Data Gathering & Assessment","workstream":"01. Foundational Build","phase":"00. Users","impact":"2. Medium","category":"Configuration and Table Build","duration":15,"task":"Customize local roles to match organizational roles/titles","dateModel":"Go Live","daysOffset":60},{"stage":"2. Data Gathering & Assessment","workstream":"01. Foundational Build","phase":"00. Users","impact":"2. Medium","category":"Configuration and Table Build","duration":5,"task":"Build Local Roles","dateModel":"Go Live","daysOffset":50},{"stage":"2. Data Gathering & Assessment","workstream":"01. Foundational Build","phase":"00. Users","impact":"3. Low","category":"Configuration and Table Build","duration":5,"task":"Gather info and build all end users in athenaOne","dateModel":"Go Live","daysOffset":50},{"stage":"2. Data Gathering & Assessment","workstream":"01. Foundational Build","phase":"00. Users","impact":"3. Low","category":"Configuration and Table Build","duration":5,"task":"Configure User Access to Departments","dateModel":"Go Live","daysOffset":50},{"stage":"2. Data Gathering & Assessment","workstream":"02. Payer Enrollment/Banking/CCP","phase":"01. Banking, Enrollment, & Remittance","impact":"1. High","category":"Enrollment","duration":10,"task":"Provide new account information for US Bank setup","dateModel":"Client Kick Off","daysOffset":5},{"stage":"2. Data Gathering & Assessment","workstream":"02. Payer Enrollment/Banking/CCP","phase":"01. Banking, Enrollment, & Remittance","impact":"1. High","category":"Enrollment","duration":10,"task":"Confirm US Bank has sent e-sign application to signers","dateModel":"Client Kick Off","daysOffset":10},{"stage":"2. Data Gathering & Assessment","workstream":"02. Payer Enrollment/Banking/CCP","phase":"01. Banking, Enrollment, & Remittance","impact":"1. High","category":"Enrollment","duration":10,"task":"Payer List","dateModel":"Client Kick Off","daysOffset":-20},{"stage":"2. Data Gathering & Assessment","workstream":"03. Revenue Cycle","phase":"01. Banking, Enrollment, & Remittance","impact":"1. High","category":"Configuration and Table Build","duration":10,"task":"Request Legacy Claim (Non-athena Remittance) Routing Rules","dateModel":"Go Live","daysOffset":70},{"stage":"2. Data Gathering & Assessment","workstream":"03. Revenue Cycle","phase":"03. Billing Admin","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Build Fee Schedule placeholder(s)","dateModel":"Go Live","daysOffset":45},{"stage":"2. Data Gathering & Assessment","workstream":"03. Revenue Cycle","phase":"03. Billing Admin","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Review Proc Code Groups, Modifiers, and Fee Schedules","dateModel":"Go Live","daysOffset":45},{"stage":"2. Data Gathering & Assessment","workstream":"04. Clinical Build","phase":"05. Clinical Build","impact":"1. High","category":"Configuration and Table Build","duration":10,"task":"Run Pre-Configuration for new specialties","dateModel":"Client Kick Off","daysOffset":5},{"stage":"2. Data Gathering & Assessment","workstream":"04. Clinical Build","phase":"05. Clinical Build","impact":"2. Medium","category":"Configuration and Table Build","duration":5,"task":"Identify specialties and pre-configure clinical admin tables","dateModel":"Go Live","daysOffset":45},{"stage":"2. Data Gathering & Assessment","workstream":"04. Clinical Build","phase":"Practice Assessment","impact":"2. Medium","category":"Configuration and Table Build","duration":5,"task":"Send Clinical Data Elements for import via case for Clinical Provider Imports","dateModel":"Go Live","daysOffset":45},{"stage":"2. Data Gathering & Assessment","workstream":"04. Clinical Build","phase":"Tablespace Architecture and Primary Build","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Organization Created in Nuance Management Center","dateModel":"Client Kick Off","daysOffset":5},{"stage":"2. Data Gathering & Assessment","workstream":"05. Patient Engagement","phase":"08. Communicator Build","impact":"3. Low","category":"Configuration and Table Build","duration":5,"task":"Ensure all automated calls/emails turned off during build","dateModel":"Go Live","daysOffset":70},{"stage":"2. Data Gathering & Assessment","workstream":"05. Patient Engagement","phase":"Tablespace Architecture and Primary Build","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Confirm/Build Communicator Brands","dateModel":"Go Live","daysOffset":50},{"stage":"2. Data Gathering & Assessment","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Data Management","duration":5,"task":"Complete Data Imports Integration Request","dateModel":"Client Kick Off","daysOffset":0},{"stage":"2. Data Gathering & Assessment","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Discuss/finalize gap period strategy","dateModel":"Go Live","daysOffset":50},{"stage":"2. Data Gathering & Assessment","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"2. Medium","category":"Data Management","duration":65,"task":"athenaOne Production Demographics (New Logo)","dateModel":"Go Live","daysOffset":80},{"stage":"2. Data Gathering & Assessment","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"2. Medium","category":"Data Management","duration":15,"task":"Data Migration Kick-Off","dateModel":"Client Kick Off","daysOffset":-10},{"stage":"2. Data Gathering & Assessment","workstream":"Executive Steering Committee (ESC)","phase":"Project Kick Off","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Schedule Executive Steering Committee","dateModel":"Client Kick Off","daysOffset":5},{"stage":"2. Data Gathering & Assessment","workstream":"Executive Steering Committee (ESC)","phase":"Project Kick Off","impact":"2. Medium","category":"Org Readiness and Change Management","duration":5,"task":"Schedule Executive Steering Committee / Sponsor Check-In","dateModel":"Client Kick Off","daysOffset":5},{"stage":"2. Data Gathering & Assessment","workstream":"Executive Steering Committee (ESC)","phase":"Project Kick Off","impact":"3. Low","category":"Org Readiness and Change Management","duration":10,"task":"Conduct Organization-wide Kickoff","dateModel":"Client Kick Off","daysOffset":0},{"stage":"2. Data Gathering & Assessment","workstream":"Infrastructure and Technical Readiness","phase":"02. Credit Card Plus","impact":"1. High","category":"Technical Readiness","duration":5,"task":"Submit case to add/migrate Merchant ID's","dateModel":"Go Live","daysOffset":35},{"stage":"2. Data Gathering & Assessment","workstream":"Infrastructure and Technical Readiness","phase":"02. Credit Card Plus","impact":"2. Medium","category":"Technical Readiness","duration":5,"task":"Determine if any new CCP devices needed","dateModel":"Go Live","daysOffset":35},{"stage":"2. Data Gathering & Assessment","workstream":"Infrastructure and Technical Readiness","phase":"Practice Assessment","impact":"2. Medium","category":"Technical Readiness","duration":10,"task":"Complete Technical Assessment","dateModel":"Client Kick Off","daysOffset":5},{"stage":"2. Data Gathering & Assessment","workstream":"Integrations","phase":"Interfaces","impact":"1. High","category":"Integration","duration":40,"task":"Submit/Monitor all Integration Requests","dateModel":"Go Live","daysOffset":70},{"stage":"2. Data Gathering & Assessment","workstream":"Integrations","phase":"Interfaces","impact":"1. High","category":"Integration","duration":25,"task":"Confirm all ISQs and integration packages are completed and returned","dateModel":"Client Kick Off","daysOffset":5},{"stage":"2. Data Gathering & Assessment","workstream":"Integrations","phase":"Interfaces","impact":"1. High","category":"Integration","duration":10,"task":"Ensure client provides lab account numbers","dateModel":"Go Live","daysOffset":40},{"stage":"2. Data Gathering & Assessment","workstream":"Organizational Readiness","phase":"Communication Planning","impact":"3. Low","category":"Org Readiness and Change Management","duration":15,"task":"Establish and document provider/staff communication channels","dateModel":"Client Kick Off","daysOffset":15},{"stage":"2. Data Gathering & Assessment","workstream":"Organizational Readiness","phase":"Communication Planning","impact":"3. Low","category":"Org Readiness and Change Management","duration":10,"task":"Deliver \"Client Communication Plan\"","dateModel":"Client Kick Off","daysOffset":15},{"stage":"2. Data Gathering & Assessment","workstream":"Project Management Committee (PMC)","phase":"Communication Planning","impact":"3. Low","category":"Org Readiness and Change Management","duration":10,"task":"Initial internal Project Communication and Planning Meeting","dateModel":"Client Kick Off","daysOffset":0},{"stage":"2. Data Gathering & Assessment","workstream":"Project Management Committee (PMC)","phase":"Practice Assessment","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Create/Deliver Practice Assessment Summary / Tollgate 1","dateModel":"Client Kick Off","daysOffset":20},{"stage":"2. Data Gathering & Assessment","workstream":"Quality Management/P4P","phase":"QM & P4P Programs","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Submit case for quality program enrollment","dateModel":"Go Live","daysOffset":45},{"stage":"2. Data Gathering & Assessment","workstream":"Quality Management/P4P","phase":"QM & P4P Programs","impact":"2. Medium","category":"Configuration and Table Build","duration":20,"task":"Identify Quality Program Needs","dateModel":"Client Kick Off","daysOffset":30},{"stage":"2. Data Gathering & Assessment","workstream":"Reporting","phase":"Practice Assessment","impact":"2. Medium","category":"Configuration and Table Build","duration":30,"task":"Report Assessment","dateModel":"Client Kick Off","daysOffset":15},{"stage":"2. Data Gathering & Assessment","workstream":"Training","phase":"Configuration and Workflow Workshop","impact":"1. High","category":"Training/ Go Live Readiness","duration":10,"task":"Conduct CWW","dateModel":"Client Kick Off","daysOffset":15},{"stage":"2. Data Gathering & Assessment","workstream":"Training","phase":"Configuration and Workflow Workshop","impact":"2. Medium","category":"Training/ Go Live Readiness","duration":15,"task":"Pre-live eLearning for CWW attendees","dateModel":"Client Kick Off","daysOffset":10},{"stage":"2. Data Gathering & Assessment","workstream":"General","phase":"Care Manager Workstream","impact":"2. Medium","category":"Org Readiness and Change Management","duration":10,"task":"Complete Care Operational Assessment","dateModel":"Go Live","daysOffset":55},{"stage":"2. Data Gathering & Assessment","workstream":"General","phase":"Data Feed Implementation","impact":"1. High","category":"Data Management","duration":10,"task":"Initial Usability Review","dateModel":"Go Live","daysOffset":47},{"stage":"3. Configuration & Workflow Design","workstream":"01. Foundational Build","phase":"00. Users","impact":"2. Medium","category":"Configuration and Table Build","duration":30,"task":"Configure User Access to Provider Data for providers in Provider Profiles page","dateModel":"Go Live","daysOffset":30},{"stage":"3. Configuration & Workflow Design","workstream":"01. Foundational Build","phase":"00. Users","impact":"2. Medium","category":"Configuration and Table Build","duration":30,"task":"Configure User Access to Departments for providers in Provider Profiles page","dateModel":"Go Live","daysOffset":30},{"stage":"3. Configuration & Workflow Design","workstream":"01. Foundational Build","phase":"00. Users","impact":"2. Medium","category":"Configuration and Table Build","duration":10,"task":"Link usernames to new tablespace if usernames will remain the same","dateModel":"Go Live","daysOffset":65},{"stage":"3. Configuration & Workflow Design","workstream":"02. Payer Enrollment/Banking/CCP","phase":"01. Banking, Enrollment, & Remittance","impact":"1. High","category":"Enrollment","duration":10,"task":"Complete Medical Group and Provider Credentialing Tables","dateModel":"Go Live","daysOffset":55},{"stage":"3. Configuration & Workflow Design","workstream":"02. Payer Enrollment/Banking/CCP","phase":"01. Banking, Enrollment, & Remittance","impact":"1. High","category":"Enrollment","duration":10,"task":"Confirm Enrollment Kickoff report run","dateModel":"Go Live","daysOffset":55},{"stage":"3. Configuration & Workflow Design","workstream":"02. Payer Enrollment/Banking/CCP","phase":"01. Banking, Enrollment, & Remittance","impact":"2. Medium","category":"Enrollment","duration":50,"task":"ERA Fileshare Development","dateModel":"Go Live","daysOffset":55},{"stage":"3. Configuration & Workflow Design","workstream":"03. Revenue Cycle","phase":"03. Billing Admin","impact":"1. High","category":"Configuration and Table Build","duration":20,"task":"Add new departments/provider groups to exploding codes","dateModel":"Go Live","daysOffset":40},{"stage":"3. Configuration & Workflow Design","workstream":"03. Revenue Cycle","phase":"03. Billing Admin","impact":"1. High","category":"Configuration and Table Build","duration":10,"task":"Review/Build Locally Administered Insurance Packages","dateModel":"Go Live","daysOffset":45},{"stage":"3. Configuration & Workflow Design","workstream":"04. Clinical Build","phase":"05. Clinical Build","impact":"1. High","category":"Configuration and Table Build","duration":15,"task":"Link new Departments to existing Office Order Types","dateModel":"Go Live","daysOffset":45},{"stage":"3. Configuration & Workflow Design","workstream":"04. Clinical Build","phase":"05. Clinical Build","impact":"1. High","category":"Configuration and Table Build","duration":10,"task":"Provider specific configurations","dateModel":"Go Live","daysOffset":20},{"stage":"3. Configuration & Workflow Design","workstream":"04. Clinical Build","phase":"05. Clinical Build","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Discuss and finalize strategy for Provider Signature capture/upload","dateModel":"Go Live","daysOffset":15},{"stage":"3. Configuration & Workflow Design","workstream":"05. Patient Engagement","phase":"08. Communicator Build","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Configure Content Management at Practice-Level","dateModel":"Go Live","daysOffset":60},{"stage":"3. Configuration & Workflow Design","workstream":"05. Patient Engagement","phase":"08. Communicator Build","impact":"2. Medium","category":"Configuration and Table Build","duration":15,"task":"Review Communicator settings for athenaTelehealth best practices","dateModel":"Go Live","daysOffset":35},{"stage":"3. Configuration & Workflow Design","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Data Management","duration":20,"task":"Discuss/finalize gap period strategy","dateModel":"Go Live","daysOffset":40},{"stage":"3. Configuration & Workflow Design","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Data Management","duration":20,"task":"Future Appointments (Final Import)","dateModel":"Go Live","daysOffset":20},{"stage":"3. Configuration & Workflow Design","workstream":"Infrastructure and Technical Readiness","phase":"02. Credit Card Plus","impact":"1. High","category":"Technical Readiness","duration":10,"task":"Install/Test CCP devices","dateModel":"Go Live","daysOffset":15},{"stage":"3. Configuration & Workflow Design","workstream":"Infrastructure and Technical Readiness","phase":"Technical Infrastructure","impact":"2. Medium","category":"Technical Readiness","duration":30,"task":"Network Requirements","dateModel":"Go Live","daysOffset":55},{"stage":"3. Configuration & Workflow Design","workstream":"Integrations","phase":"Interfaces","impact":"1. High","category":"Integration","duration":10,"task":"Ensure End User Interface Testing Complete","dateModel":"Go Live","daysOffset":25},{"stage":"3. Configuration & Workflow Design","workstream":"Integrations","phase":"Interfaces","impact":"2. Medium","category":"Integration","duration":20,"task":"PDMP Configuration","dateModel":"Go Live","daysOffset":30},{"stage":"3. Configuration & Workflow Design","workstream":"Organizational Readiness","phase":"Communication Planning","impact":"1. High","category":"Training/ Go Live Readiness","duration":5,"task":"GL Support Strategy Discussion","dateModel":"Go Live","daysOffset":60},{"stage":"3. Configuration & Workflow Design","workstream":"Project Management Committee (PMC)","phase":"Go-Live Preparation","impact":"1. High","category":"Org Readiness and Change Management","duration":20,"task":"Review the pre-live readiness dashboard","dateModel":"Go Live","daysOffset":20},{"stage":"3. Configuration & Workflow Design","workstream":"Project Management Committee (PMC)","phase":"Go-Live Preparation","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Pre-EUT tablespace readiness call \"Tollgate 2\"","dateModel":"Go Live","daysOffset":20},{"stage":"3. Configuration & Workflow Design","workstream":"Quality Management/P4P","phase":"QM & P4P Programs","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Request Quality Program Enrollment","dateModel":"Go Live","daysOffset":35},{"stage":"3. Configuration & Workflow Design","workstream":"Quality Management/P4P","phase":"QM & P4P Programs","impact":"2. Medium","category":"Configuration and Table Build","duration":20,"task":"Verify Clinical Guidelines are configured for each specialty","dateModel":"Go Live","daysOffset":35},{"stage":"3. Configuration & Workflow Design","workstream":"Training","phase":"End User Training","impact":"2. Medium","category":"Training/ Go Live Readiness","duration":20,"task":"Schedule 1:1 Clinical Coaching Calls","dateModel":"Go Live","daysOffset":40},{"stage":"3. Configuration & Workflow Design","workstream":"Training","phase":"End User Training","impact":"2. Medium","category":"Training/ Go Live Readiness","duration":5,"task":"Instruct providers to add and complete the athenaOne App eLearning","dateModel":"Go Live","daysOffset":15},{"stage":"3. Configuration & Workflow Design","workstream":"General","phase":"athenaClinicals Data Feed Implementation","impact":"2. Medium","category":"Data Management","duration":15,"task":"Implement athenaClinicals Data Feed","dateModel":"Go Live","daysOffset":25},{"stage":"3. Configuration & Workflow Design","workstream":"General","phase":"Care Manager Workstream","impact":"1. High","category":"Training/ Go Live Readiness","duration":10,"task":"Complete Population Health eLearnings","dateModel":"Go Live","daysOffset":40},{"stage":"4. Training and Go-Live","workstream":"01. Foundational Build","phase":"Authorization Management","impact":"1. High","category":"Training/ Go Live Readiness","duration":5,"task":"Schedule/Conduct Training Call","dateModel":"Go Live","daysOffset":10},{"stage":"4. Training and Go-Live","workstream":"01. Foundational Build","phase":"Authorization Management","impact":"1. High","category":"Training/ Go Live Readiness","duration":1,"task":"Confirm Authorization Management Settings","dateModel":"Go Live","daysOffset":1},{"stage":"4. Training and Go-Live","workstream":"02. Payer Enrollment/Banking/CCP","phase":"Go-Live Preparation","impact":"1. High","category":"Enrollment","duration":5,"task":"Send Dr. First Surescripts Report with Surescripts Enrollment Case","dateModel":"Go Live","daysOffset":10},{"stage":"4. Training and Go-Live","workstream":"02. Payer Enrollment/Banking/CCP","phase":"Go-Live Preparation","impact":"1. High","category":"Enrollment","duration":5,"task":"Create Surescripts case to either generate new SPIs or Migrate Existing SPIs","dateModel":"Go Live","daysOffset":20},{"stage":"4. Training and Go-Live","workstream":"03. Revenue Cycle","phase":"Advanced Services","impact":"1. High","category":"Configuration and Table Build","duration":1,"task":"Confirm \"Insurance Detection\" Admin Setting is ON","dateModel":"Go Live","daysOffset":1},{"stage":"4. Training and Go-Live","workstream":"03. Revenue Cycle","phase":"Advanced Services","impact":"2. Medium","category":"Training/ Go Live Readiness","duration":5,"task":"Send Pre Go Live Email","dateModel":"Go Live","daysOffset":-5},{"stage":"4. Training and Go-Live","workstream":"04. Clinical Build","phase":"05. Clinical Build","impact":"2. Medium","category":"Configuration and Table Build","duration":10,"task":"Confirm Provider Order Delegation Complete in destination tablespace","dateModel":"Go Live","daysOffset":10},{"stage":"4. Training and Go-Live","workstream":"04. Clinical Build","phase":"05. Clinical Build","impact":"2. Medium","category":"Training/ Go Live Readiness","duration":5,"task":"Update User Preferences with Voice Solutions","dateModel":"Go Live","daysOffset":20},{"stage":"4. Training and Go-Live","workstream":"05. Patient Engagement","phase":"08. Communicator Build","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Publish Patient Portal link to client website","dateModel":"Go Live","daysOffset":5},{"stage":"4. Training and Go-Live","workstream":"05. Patient Engagement","phase":"Go-Live Preparation","impact":"1. High","category":"Training/ Go Live Readiness","duration":5,"task":"Activate destination tablespace Communicator calls","dateModel":"Go Live","daysOffset":5},{"stage":"4. Training and Go-Live","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"1. High","category":"Data Management","duration":1,"task":"Run migration into new tablespace (Live)","dateModel":"Go Live","daysOffset":0},{"stage":"4. Training and Go-Live","workstream":"06. Data Imports","phase":"Go-Live Preparation","impact":"1. High","category":"Data Management","duration":5,"task":"Manually Add Patients and Update Appointments Post-Final Import","dateModel":"Go Live","daysOffset":5},{"stage":"4. Training and Go-Live","workstream":"Infrastructure and Technical Readiness","phase":"02. Credit Card Plus","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Install/Test CCP devices","dateModel":"Go Live","daysOffset":5},{"stage":"4. Training and Go-Live","workstream":"Integrations","phase":"Interfaces","impact":"1. High","category":"Integration","duration":5,"task":"Confirm Interface Go-Live Authorizations are signed","dateModel":"Go Live","daysOffset":10},{"stage":"4. Training and Go-Live","workstream":"Integrations","phase":"Interfaces","impact":"2. Medium","category":"Integration","duration":10,"task":"Train client on Interface Message Queue Manager","dateModel":"Go Live","daysOffset":10},{"stage":"4. Training and Go-Live","workstream":"Organizational Readiness","phase":"Go-Live Preparation","impact":"1. High","category":"Training/ Go Live Readiness","duration":10,"task":"Finalize GL Support Smartsheet","dateModel":"Go Live","daysOffset":40},{"stage":"4. Training and Go-Live","workstream":"Organizational Readiness","phase":"Go-Live Preparation","impact":"1. High","category":"Training/ Go Live Readiness","duration":9,"task":"Conduct internal prep call with GL resources","dateModel":"Go Live","daysOffset":10},{"stage":"4. Training and Go-Live","workstream":"Project Management Committee (PMC)","phase":"Go-Live Preparation","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"athenaOne GL Authorization / Tollgate 3","dateModel":"Go Live","daysOffset":5},{"stage":"4. Training and Go-Live","workstream":"Project Management Committee (PMC)","phase":"Go-Live Preparation","impact":"1. High","category":"Training/ Go Live Readiness","duration":5,"task":"confirm client go-live authorization signer","dateModel":"Go Live","daysOffset":15},{"stage":"4. Training and Go-Live","workstream":"Quality Management/P4P","phase":"QM & P4P Programs","impact":"2. Medium","category":"Training/ Go Live Readiness","duration":5,"task":"Review Quality Performance Tools","dateModel":"Post Go Live","daysOffset":20},{"stage":"4. Training and Go-Live","workstream":"Training","phase":"End User Training","impact":"1. High","category":"Training/ Go Live Readiness","duration":20,"task":"Complete Training & Go-Live Support Prep Guide","dateModel":"Go Live","daysOffset":35},{"stage":"4. Training and Go-Live","workstream":"Training","phase":"End User Training","impact":"1. High","category":"Training/ Go Live Readiness","duration":20,"task":"Conduct End User Training (EUT)","dateModel":"Go Live","daysOffset":20},{"stage":"4. Training and Go-Live","workstream":"Training","phase":"End User Training","impact":"1. High","category":"Training/ Go Live Readiness","duration":5,"task":"Complete EUT Grid","dateModel":"Go Live","daysOffset":45},{"stage":"4. Training and Go-Live","workstream":"General","phase":"Go Live Prep","impact":"1. High","category":"Configuration and Table Build","duration":5,"task":"Client to complete Pop Health User Template","dateModel":"Go Live","daysOffset":20},{"stage":"4. Training and Go-Live","workstream":"General","phase":"Go Live Prep","impact":"1. High","category":"Data Management","duration":1,"task":"Push data to production tablespace","dateModel":"Go Live","daysOffset":11},{"stage":"5. Post-Live Support","workstream":"01. Foundational Build","phase":"Authorization Management","impact":"3. Low","category":"Org Readiness and Change Management","duration":1,"task":"Prepare/Send final transition notification to CSM","dateModel":"Post Go Live","daysOffset":45},{"stage":"5. Post-Live Support","workstream":"03. Revenue Cycle","phase":"Advanced Services","impact":"3. Low","category":"Org Readiness and Change Management","duration":10,"task":"Schedule/Conduct 2-Week Post Live Call","dateModel":"Post Go Live","daysOffset":5},{"stage":"5. Post-Live Support","workstream":"03. Revenue Cycle","phase":"Issue Tracking and Tablespace Monitoring","impact":"1. High","category":"Org Readiness and Change Management","duration":45,"task":"Tablespace monitoring","dateModel":"Go Live","daysOffset":15},{"stage":"5. Post-Live Support","workstream":"04. Clinical Build","phase":"Post-Live Configuration","impact":"2. Medium","category":"Configuration and Table Build","duration":15,"task":"Clinical Configuration Optimization","dateModel":"Post Go Live","daysOffset":5},{"stage":"5. Post-Live Support","workstream":"05. Patient Engagement","phase":"Post-Live Configuration","impact":"2. Medium","category":"Configuration and Table Build","duration":15,"task":"Ensure Population Health Campaigns/AWO activated","dateModel":"Post Go Live","daysOffset":5},{"stage":"5. Post-Live Support","workstream":"06. Data Imports","phase":"09. Data Imports","impact":"2. Medium","category":"Data Management","duration":15,"task":"Delta Clinical Data Import (Post-Live)","dateModel":"Post Go Live","daysOffset":20},{"stage":"5. Post-Live Support","workstream":"Executive Steering Committee (ESC)","phase":"Transition to Post-Live Teams","impact":"1. High","category":"Org Readiness and Change Management","duration":10,"task":"Conduct Transition to CSM Meeting","dateModel":"Post Go Live","daysOffset":20},{"stage":"5. Post-Live Support","workstream":"Executive Steering Committee (ESC)","phase":"Transition to Post-Live Teams","impact":"3. Low","category":"Org Readiness and Change Management","duration":15,"task":"Schedule/Conduct project debrief call","dateModel":"Post Go Live","daysOffset":10},{"stage":"5. Post-Live Support","workstream":"Project Management Committee (PMC)","phase":"Go-Live Preparation","impact":"1. High","category":"Training/ Go Live Readiness","duration":1,"task":"athenaOne Go Live","dateModel":"Go Live","daysOffset":0},{"stage":"5. Post-Live Support","workstream":"Quality Management/P4P","phase":"QM & P4P Programs","impact":"2. Medium","category":"Configuration and Table Build","duration":30,"task":"QA quality program enrollments","dateModel":"Post Go Live","daysOffset":0},{"stage":"5. Post-Live Support","workstream":"Training","phase":"Post-Live Configuration","impact":"2. Medium","category":"Configuration and Table Build","duration":10,"task":"Designate Community Admin Users","dateModel":"Post Go Live","daysOffset":0},{"stage":"5. Post-Live Support","workstream":"Training","phase":"Post-Live Training","impact":"1. High","category":"Org Readiness and Change Management","duration":5,"task":"Assist with first month-end reconciliation","dateModel":"Post Go Live","daysOffset":20},{"stage":"5. Post-Live Support","workstream":"Training","phase":"Post-Live Training","impact":"1. High","category":"Training/ Go Live Readiness","duration":20,"task":"Identify Need for and Facilitate Post-Live Training","dateModel":"Go Live","daysOffset":5}];

const STAGES = ["1. Onboarding Kick-Off","2. Data Gathering & Assessment","3. Configuration & Workflow Design","4. Training and Go-Live","5. Post-Live Support"];
const STAGE_LABELS = ["Kick-Off","Data Gathering","Configuration","Training & Go-Live","Post-Live"];
const STAGE_COLORS = ["#3B82F6","#8B5CF6","#F59E0B","#10B981","#64748B"];

const WORKSTREAMS = ["01. Foundational Build","02. Payer Enrollment/Banking/CCP","03. Revenue Cycle","04. Clinical Build","05. Patient Engagement","06. Data Imports","Executive Steering Committee (ESC)","Infrastructure and Technical Readiness","Integrations","Organizational Readiness","Project Management Committee (PMC)","Quality Management/P4P","Reporting","Training","General"];

const statusColors = { "Not Started":"#64748B", "In Progress":"#3B82F6", "Complete":"#10B981", "Blocked":"#EF4444", "On Hold":"#F59E0B" };

function generateClinicTasks(kickoffDate, goLiveDate) {
  const kickoff = new Date(kickoffDate);
  const golive = new Date(goLiveDate);
  return TASK_TEMPLATES.map((t, i) => {
    let base = t.dateModel === "Client Kick Off" ? kickoff : t.dateModel === "Go Live" ? golive : golive;
    let startDate = new Date(base);
    startDate.setDate(startDate.getDate() + t.daysOffset);
    let endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + t.duration);
    return {
      id: `task_${i}`,
      stage: t.stage, workstream: t.workstream, phase: t.phase,
      task: t.task, impact: t.impact, category: t.category,
      duration: t.duration, startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0], status: "Not Started", notes: ""
    };
  });
}

const initStorage = async () => {
  try {
    const res = await window.storage.get('arete-clinics');
    return res ? JSON.parse(res.value) : [];
  } catch { return []; }
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [clinics, setClinics] = useState([]);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [view, setView] = useState("dashboard"); // dashboard | clinic | add
  const [loaded, setLoaded] = useState(false);
  const [filterStage, setFilterStage] = useState("All");
  const [filterWorkstream, setFilterWorkstream] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [ganttWorkstream, setGanttWorkstream] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [addForm, setAddForm] = useState({ name:"", contact:"", kickoffDate:"", goLiveDate:"", status:"Active" });

  useEffect(() => {
    initStorage().then(data => { setClinics(data); setLoaded(true); });
  }, []);

  const saveClinic = useCallback(async (updated) => {
    try { await window.storage.set('arete-clinics', JSON.stringify(updated)); } catch {}
    setClinics(updated);
  }, []);

  const addClinic = () => {
    if (!addForm.name || !addForm.kickoffDate || !addForm.goLiveDate) return;
    const newClinic = {
      id: Date.now().toString(),
      name: addForm.name,
      contact: addForm.contact,
      kickoffDate: addForm.kickoffDate,
      goLiveDate: addForm.goLiveDate,
      projectStatus: addForm.status,
      tasks: generateClinicTasks(addForm.kickoffDate, addForm.goLiveDate),
      createdAt: new Date().toISOString()
    };
    const updated = [...clinics, newClinic];
    saveClinic(updated);
    setAddForm({ name:"", contact:"", kickoffDate:"", goLiveDate:"", status:"Active" });
    setSelectedClinic(newClinic.id);
    setView("clinic");
  };

  const updateTask = useCallback((clinicId, taskId, field, value) => {
    const updated = clinics.map(c => c.id !== clinicId ? c : {
      ...c, tasks: c.tasks.map(t => t.id !== taskId ? t : { ...t, [field]: value })
    });
    saveClinic(updated);
  }, [clinics, saveClinic]);

  const deleteClinic = useCallback((clinicId) => {
    const updated = clinics.filter(c => c.id !== clinicId);
    saveClinic(updated);
    if (selectedClinic === clinicId) { setSelectedClinic(null); setView("dashboard"); }
  }, [clinics, selectedClinic, saveClinic]);

  const getClinicStats = (clinic) => {
    const tasks = clinic.tasks;
    const total = tasks.length;
    const complete = tasks.filter(t => t.status === "Complete").length;
    const inProgress = tasks.filter(t => t.status === "In Progress").length;
    const blocked = tasks.filter(t => t.status === "Blocked").length;
    const pct = total ? Math.round((complete / total) * 100) : 0;
    // Current stage: first stage not fully complete
    const stageStats = STAGES.map(s => {
      const st = tasks.filter(t => t.stage === s);
      const sc = st.filter(t => t.status === "Complete").length;
      return { stage: s, total: st.length, complete: sc, pct: st.length ? Math.round(sc/st.length*100) : 0 };
    });
    return { total, complete, inProgress, blocked, pct, stageStats };
  };

  const clinic = clinics.find(c => c.id === selectedClinic);

  if (!loaded) return (
    <div style={{ background:"#0A0F1E", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ color:"#60A5FA", fontFamily:"'DM Mono', monospace", fontSize:14 }}>Loading Arete Onboarding Hub…</div>
    </div>
  );

  return (
    <div style={{ background:"#0A0F1E", minHeight:"100vh", fontFamily:"'Inter', 'system-ui', sans-serif", color:"#E2E8F0" }}>
      {/* ── NAV ── */}
      <Nav clinics={clinics} selectedClinic={selectedClinic} setSelectedClinic={id => { setSelectedClinic(id); setView("clinic"); setFilterStage("All"); setFilterWorkstream("All"); setFilterStatus("All"); }} view={view} setView={setView} />
      {/* ── MAIN ── */}
      <div style={{ maxWidth:1400, margin:"0 auto", padding:"24px 16px" }}>
        {view === "dashboard" && <Dashboard clinics={clinics} getClinicStats={getClinicStats} setSelectedClinic={id => { setSelectedClinic(id); setView("clinic"); }} setView={setView} deleteClinic={deleteClinic} />}
        {view === "add" && <AddClinic form={addForm} setForm={setAddForm} onAdd={addClinic} onCancel={() => setView("dashboard")} />}
        {view === "clinic" && clinic && (
          <ClinicView
            clinic={clinic}
            getClinicStats={getClinicStats}
            updateTask={updateTask}
            filterStage={filterStage} setFilterStage={setFilterStage}
            filterWorkstream={filterWorkstream} setFilterWorkstream={setFilterWorkstream}
            filterStatus={filterStatus} setFilterStatus={setFilterStatus}
            ganttWorkstream={ganttWorkstream} setGanttWorkstream={setGanttWorkstream}
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
          />
        )}
      </div>
    </div>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav({ clinics, selectedClinic, setSelectedClinic, view, setView }) {
  return (
    <nav style={{ background:"#0D1424", borderBottom:"1px solid #1E2D4A", padding:"0 20px", display:"flex", alignItems:"center", gap:12, height:56, position:"sticky", top:0, zIndex:100 }}>
      <div onClick={() => setView("dashboard")} style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
        <div style={{ width:28, height:28, background:"linear-gradient(135deg, #3B82F6, #8B5CF6)", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700 }}>A</div>
        <span style={{ fontWeight:700, fontSize:14, color:"#F1F5F9", letterSpacing:"0.02em" }}>Arete</span>
        <span style={{ color:"#475569", fontSize:12, fontWeight:400 }}>/ AthenaOne Onboarding</span>
      </div>
      <div style={{ flex:1 }} />
      <div style={{ display:"flex", gap:6, overflowX:"auto", maxWidth:600 }}>
        {clinics.map(c => (
          <button key={c.id} onClick={() => setSelectedClinic(c.id)} style={{ padding:"4px 12px", borderRadius:20, border:"1px solid", borderColor: selectedClinic === c.id ? "#3B82F6" : "#1E2D4A", background: selectedClinic === c.id ? "#1E3A5F" : "transparent", color: selectedClinic === c.id ? "#60A5FA" : "#94A3B8", fontSize:12, cursor:"pointer", whiteSpace:"nowrap", fontWeight: selectedClinic === c.id ? 600 : 400 }}>
            {c.name}
          </button>
        ))}
      </div>
      <button onClick={() => setView("add")} style={{ padding:"6px 14px", background:"#3B82F6", border:"none", borderRadius:6, color:"white", fontSize:12, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap" }}>+ Add Clinic</button>
    </nav>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ clinics, getClinicStats, setSelectedClinic, setView, deleteClinic }) {
  const overallStats = useMemo(() => {
    const all = clinics.flatMap(c => c.tasks);
    const total = all.length, complete = all.filter(t => t.status === "Complete").length;
    const inProgress = all.filter(t => t.status === "In Progress").length;
    const blocked = all.filter(t => t.status === "Blocked").length;
    return { total, complete, inProgress, blocked, pct: total ? Math.round(complete/total*100) : 0 };
  }, [clinics]);

  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:22, fontWeight:700, color:"#F1F5F9", margin:"0 0 4px" }}>Onboarding Command Center</h1>
        <p style={{ color:"#64748B", fontSize:13, margin:0 }}>{clinics.length} active clinic{clinics.length !== 1 ? "s" : ""} on AthenaOne EHR</p>
      </div>

      {/* Stat cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(160px, 1fr))", gap:12, marginBottom:24 }}>
        {[
          { label:"Total Tasks", value: overallStats.total, color:"#60A5FA" },
          { label:"Complete", value: overallStats.complete, color:"#34D399" },
          { label:"In Progress", value: overallStats.inProgress, color:"#60A5FA" },
          { label:"Blocked", value: overallStats.blocked, color:"#F87171" },
          { label:"Overall Progress", value: overallStats.pct + "%", color: overallStats.pct >= 75 ? "#34D399" : overallStats.pct >= 40 ? "#60A5FA" : "#F59E0B" },
          { label:"Clinics", value: clinics.length, color:"#A78BFA" },
        ].map(s => (
          <div key={s.label} style={{ background:"#111827", border:"1px solid #1E2D4A", borderRadius:10, padding:"14px 16px" }}>
            <div style={{ fontSize:22, fontWeight:700, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:11, color:"#64748B", marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {clinics.length === 0 ? (
        <div style={{ textAlign:"center", padding:"60px 20px", border:"2px dashed #1E2D4A", borderRadius:12 }}>
          <div style={{ fontSize:32, marginBottom:12 }}>🏥</div>
          <h3 style={{ color:"#94A3B8", fontSize:16, margin:"0 0 8px" }}>No clinics yet</h3>
          <p style={{ color:"#475569", fontSize:13, marginBottom:16 }}>Add your first clinic to start tracking the onboarding process.</p>
          <button onClick={() => setView("add")} style={{ padding:"8px 20px", background:"#3B82F6", border:"none", borderRadius:6, color:"white", fontSize:13, fontWeight:600, cursor:"pointer" }}>Add First Clinic</button>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(320px, 1fr))", gap:14 }}>
          {clinics.map(c => {
            const s = getClinicStats(c);
            const currentStage = s.stageStats.find(ss => ss.pct < 100)?.stage || STAGES[4];
            const stageIdx = STAGES.indexOf(currentStage);
            return (
              <div key={c.id} style={{ background:"#111827", border:"1px solid #1E2D4A", borderRadius:12, padding:18, cursor:"pointer", transition:"border-color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor="#3B82F6"}
                onMouseLeave={e => e.currentTarget.style.borderColor="#1E2D4A"}
                onClick={() => setSelectedClinic(c.id)}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div>
                    <h3 style={{ margin:0, fontSize:15, fontWeight:700, color:"#F1F5F9" }}>{c.name}</h3>
                    {c.contact && <div style={{ fontSize:11, color:"#64748B", marginTop:2 }}>{c.contact}</div>}
                  </div>
                  <div style={{ display:"flex", gap:6 }}>
                    <span style={{ fontSize:10, fontWeight:600, color: STAGE_COLORS[stageIdx], background: STAGE_COLORS[stageIdx]+"22", padding:"3px 8px", borderRadius:12 }}>
                      {STAGE_LABELS[stageIdx]}
                    </span>
                    <button onClick={e => { e.stopPropagation(); if(confirm("Delete this clinic?")) deleteClinic(c.id); }} style={{ background:"transparent", border:"none", color:"#475569", cursor:"pointer", fontSize:14, padding:"0 2px", lineHeight:1 }}>✕</button>
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <span style={{ fontSize:11, color:"#64748B" }}>Overall Progress</span>
                    <span style={{ fontSize:11, fontWeight:700, color: s.pct >= 75 ? "#34D399" : s.pct >= 40 ? "#60A5FA" : "#F59E0B" }}>{s.pct}%</span>
                  </div>
                  <div style={{ height:5, background:"#1E2D4A", borderRadius:4, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:s.pct+"%", background:`linear-gradient(90deg, ${STAGE_COLORS[stageIdx]}, ${STAGE_COLORS[Math.min(stageIdx+1, 4)]})`, borderRadius:4, transition:"width 0.4s" }} />
                  </div>
                </div>

                {/* Stage mini progress */}
                <div style={{ display:"flex", gap:3, marginBottom:10 }}>
                  {s.stageStats.map((ss, i) => (
                    <div key={i} title={STAGE_LABELS[i] + ": " + ss.pct + "%"} style={{ flex:1, height:3, borderRadius:2, background: ss.pct === 100 ? STAGE_COLORS[i] : ss.pct > 0 ? STAGE_COLORS[i]+"88" : "#1E2D4A" }} />
                  ))}
                </div>

                <div style={{ display:"flex", gap:12, fontSize:11, color:"#64748B" }}>
                  <span>🗓 Kickoff: {c.kickoffDate}</span>
                  <span>🚀 Go-Live: {c.goLiveDate}</span>
                </div>
                <div style={{ display:"flex", gap:8, marginTop:8, fontSize:11 }}>
                  <span style={{ color:"#34D399" }}>✓ {s.complete}</span>
                  <span style={{ color:"#60A5FA" }}>◎ {s.inProgress}</span>
                  {s.blocked > 0 && <span style={{ color:"#F87171" }}>✗ {s.blocked}</span>}
                  <span style={{ color:"#475569" }}>○ {s.total - s.complete - s.inProgress - s.blocked}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── ADD CLINIC ───────────────────────────────────────────────────────────────
function AddClinic({ form, setForm, onAdd, onCancel }) {
  return (
    <div style={{ maxWidth:520, margin:"0 auto", background:"#111827", border:"1px solid #1E2D4A", borderRadius:12, padding:28 }}>
      <h2 style={{ margin:"0 0 20px", fontSize:18, fontWeight:700, color:"#F1F5F9" }}>Add New Clinic</h2>
      <p style={{ color:"#64748B", fontSize:13, margin:"0 0 20px" }}>All {TASK_TEMPLATES.length} onboarding tasks will be auto-generated based on the kickoff and go-live dates.</p>
      {[
        { label:"Clinic Name *", key:"name", type:"text", placeholder:"e.g. Riverdale Family Medicine" },
        { label:"Primary Contact", key:"contact", type:"text", placeholder:"Name / email / phone" },
        { label:"Kickoff Date *", key:"kickoffDate", type:"date" },
        { label:"Go-Live Date *", key:"goLiveDate", type:"date" },
      ].map(f => (
        <div key={f.key} style={{ marginBottom:14 }}>
          <label style={{ display:"block", fontSize:11, fontWeight:600, color:"#94A3B8", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.06em" }}>{f.label}</label>
          <input type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(p => ({...p,[f.key]:e.target.value}))}
            style={{ width:"100%", padding:"9px 12px", background:"#0A0F1E", border:"1px solid #1E2D4A", borderRadius:6, color:"#E2E8F0", fontSize:13, outline:"none", boxSizing:"border-box" }} />
        </div>
      ))}
      <div style={{ display:"flex", gap:10, marginTop:20 }}>
        <button onClick={onAdd} style={{ flex:1, padding:"10px", background:"#3B82F6", border:"none", borderRadius:6, color:"white", fontWeight:600, fontSize:13, cursor:"pointer" }}>Create Clinic</button>
        <button onClick={onCancel} style={{ padding:"10px 16px", background:"transparent", border:"1px solid #1E2D4A", borderRadius:6, color:"#64748B", fontSize:13, cursor:"pointer" }}>Cancel</button>
      </div>
    </div>
  );
}

// ─── CLINIC VIEW ──────────────────────────────────────────────────────────────
function ClinicView({ clinic, getClinicStats, updateTask, filterStage, setFilterStage, filterWorkstream, setFilterWorkstream, filterStatus, setFilterStatus, ganttWorkstream, setGanttWorkstream, searchTerm, setSearchTerm }) {
  const [activeTab, setActiveTab] = useState("tasks"); // tasks | gantt
  const s = getClinicStats(clinic);

  const filteredTasks = useMemo(() => {
    return clinic.tasks.filter(t => {
      if (filterStage !== "All" && t.stage !== filterStage) return false;
      if (filterWorkstream !== "All" && t.workstream !== filterWorkstream) return false;
      if (filterStatus !== "All" && t.status !== filterStatus) return false;
      if (searchTerm && !t.task.toLowerCase().includes(searchTerm.toLowerCase()) && !t.workstream.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    });
  }, [clinic.tasks, filterStage, filterWorkstream, filterStatus, searchTerm]);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
        <div>
          <h1 style={{ margin:"0 0 4px", fontSize:20, fontWeight:700, color:"#F1F5F9" }}>{clinic.name}</h1>
          <div style={{ fontSize:12, color:"#64748B" }}>
            {clinic.contact && <span>{clinic.contact} · </span>}
            <span>Kickoff: {clinic.kickoffDate}</span> · <span>Go-Live: {clinic.goLiveDate}</span>
          </div>
        </div>
        <div style={{ fontSize:26, fontWeight:800, color: s.pct >= 75 ? "#34D399" : s.pct >= 40 ? "#60A5FA" : "#F59E0B" }}>{s.pct}%</div>
      </div>

      {/* Stage progress */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:8, marginBottom:20 }}>
        {s.stageStats.map((ss, i) => (
          <div key={i} style={{ background:"#111827", border:"1px solid #1E2D4A", borderRadius:8, padding:"10px 12px" }}>
            <div style={{ fontSize:10, color:STAGE_COLORS[i], fontWeight:600, marginBottom:4 }}>{STAGE_LABELS[i]}</div>
            <div style={{ height:4, background:"#1E2D4A", borderRadius:2, overflow:"hidden", marginBottom:4 }}>
              <div style={{ height:"100%", width:ss.pct+"%", background:STAGE_COLORS[i], borderRadius:2 }} />
            </div>
            <div style={{ fontSize:10, color:"#64748B" }}>{ss.complete}/{ss.total}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", gap:0, borderBottom:"1px solid #1E2D4A", marginBottom:16 }}>
        {[["tasks","Task List"],["gantt","Gantt Chart"]].map(([id, label]) => (
          <button key={id} onClick={() => setActiveTab(id)} style={{ padding:"10px 20px", background:"transparent", border:"none", borderBottom: activeTab === id ? "2px solid #3B82F6" : "2px solid transparent", color: activeTab === id ? "#60A5FA" : "#64748B", fontSize:13, fontWeight: activeTab === id ? 600 : 400, cursor:"pointer" }}>{label}</button>
        ))}
      </div>

      {activeTab === "tasks" && (
        <TaskList clinic={clinic} filteredTasks={filteredTasks} updateTask={updateTask}
          filterStage={filterStage} setFilterStage={setFilterStage}
          filterWorkstream={filterWorkstream} setFilterWorkstream={setFilterWorkstream}
          filterStatus={filterStatus} setFilterStatus={setFilterStatus}
          searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      )}
      {activeTab === "gantt" && (
        <GanttChart clinic={clinic} ganttWorkstream={ganttWorkstream} setGanttWorkstream={setGanttWorkstream} updateTask={updateTask} />
      )}
    </div>
  );
}

// ─── TASK LIST ────────────────────────────────────────────────────────────────
function TaskList({ clinic, filteredTasks, updateTask, filterStage, setFilterStage, filterWorkstream, setFilterWorkstream, filterStatus, setFilterStatus, searchTerm, setSearchTerm }) {
  const [expandedTask, setExpandedTask] = useState(null);

  return (
    <div>
      {/* Filters */}
      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:14 }}>
        <input placeholder="Search tasks…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ padding:"7px 12px", background:"#111827", border:"1px solid #1E2D4A", borderRadius:6, color:"#E2E8F0", fontSize:12, outline:"none", flex:1, minWidth:160 }} />
        <select value={filterStage} onChange={e => setFilterStage(e.target.value)} style={selectStyle}>
          <option value="All">All Stages</option>
          {STAGES.map(s => <option key={s} value={s}>{STAGE_LABELS[STAGES.indexOf(s)]}</option>)}
        </select>
        <select value={filterWorkstream} onChange={e => setFilterWorkstream(e.target.value)} style={selectStyle}>
          <option value="All">All Workstreams</option>
          {WORKSTREAMS.map(w => <option key={w} value={w}>{w}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={selectStyle}>
          <option value="All">All Statuses</option>
          {Object.keys(statusColors).map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <span style={{ padding:"7px 10px", fontSize:12, color:"#64748B" }}>{filteredTasks.length} tasks</span>
      </div>

      {/* Task rows */}
      <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
        {filteredTasks.map(task => {
          const stageIdx = STAGES.indexOf(task.stage);
          const stageColor = STAGE_COLORS[stageIdx] || "#64748B";
          const isExpanded = expandedTask === task.id;
          return (
            <div key={task.id} style={{ background:"#111827", border:"1px solid #1E2D4A", borderRadius:6, overflow:"hidden" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, padding:"9px 12px", cursor:"pointer" }} onClick={() => setExpandedTask(isExpanded ? null : task.id)}>
                <div style={{ width:3, height:28, borderRadius:2, background:stageColor, flexShrink:0 }} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12, fontWeight:500, color:"#E2E8F0", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{task.task}</div>
                  <div style={{ fontSize:10, color:"#475569", marginTop:1 }}>{task.workstream} · {task.phase}</div>
                </div>
                <div style={{ display:"flex", gap:8, alignItems:"center", flexShrink:0 }}>
                  <span style={{ fontSize:10, color:"#475569", whiteSpace:"nowrap" }}>{task.startDate}</span>
                  <span style={{ fontSize:10, fontWeight:600, color: task.impact === "1. High" ? "#F87171" : task.impact === "2. Medium" ? "#F59E0B" : "#64748B" }}>{task.impact.split(". ")[1]}</span>
                  <select value={task.status} onChange={e => { e.stopPropagation(); updateTask(clinic.id, task.id, "status", e.target.value); }}
                    onClick={e => e.stopPropagation()}
                    style={{ ...selectStyle, fontSize:10, padding:"3px 6px", color:statusColors[task.status], borderColor:statusColors[task.status]+"44", background:"#0A0F1E" }}>
                    {Object.keys(statusColors).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              {isExpanded && (
                <div style={{ padding:"8px 12px 10px 23px", borderTop:"1px solid #1E2D4A", background:"#0D1424" }}>
                  <div style={{ display:"flex", gap:16, fontSize:11, color:"#64748B", marginBottom:8, flexWrap:"wrap" }}>
                    <span>Category: <span style={{ color:"#94A3B8" }}>{task.category}</span></span>
                    <span>Duration: <span style={{ color:"#94A3B8" }}>{task.duration}d</span></span>
                    <span>End: <span style={{ color:"#94A3B8" }}>{task.endDate}</span></span>
                  </div>
                  <textarea placeholder="Add notes…" value={task.notes} onChange={e => updateTask(clinic.id, task.id, "notes", e.target.value)}
                    style={{ width:"100%", padding:"6px 8px", background:"#111827", border:"1px solid #1E2D4A", borderRadius:4, color:"#94A3B8", fontSize:11, resize:"vertical", minHeight:40, outline:"none", boxSizing:"border-box" }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── GANTT CHART ──────────────────────────────────────────────────────────────
function GanttChart({ clinic, ganttWorkstream, setGanttWorkstream, updateTask }) {
  const today = new Date().toISOString().split("T")[0];

  // Filtered tasks
  const tasks = useMemo(() => {
    let t = clinic.tasks;
    if (ganttWorkstream !== "All") t = t.filter(x => x.workstream === ganttWorkstream);
    return t;
  }, [clinic.tasks, ganttWorkstream]);

  // Date range
  const { minDate, maxDate, totalDays } = useMemo(() => {
    if (!tasks.length) return { minDate: clinic.kickoffDate, maxDate: clinic.goLiveDate, totalDays: 90 };
    const dates = tasks.flatMap(t => [new Date(t.startDate), new Date(t.endDate)]);
    const min = new Date(Math.min(...dates));
    const max = new Date(Math.max(...dates));
    min.setDate(min.getDate() - 7);
    max.setDate(max.getDate() + 7);
    const totalDays = Math.ceil((max - min) / 86400000);
    return { minDate: min.toISOString().split("T")[0], maxDate: max.toISOString().split("T")[0], totalDays };
  }, [tasks, clinic]);

  const dateToX = useCallback((dateStr) => {
    const d = new Date(dateStr);
    const m = new Date(minDate);
    return Math.max(0, Math.ceil((d - m) / 86400000));
  }, [minDate]);

  // Generate month headers
  const months = useMemo(() => {
    const result = [];
    let d = new Date(minDate);
    while (d <= new Date(maxDate)) {
      result.push({ label: d.toLocaleString("default", { month: "short", year: "2-digit" }), offset: dateToX(d.toISOString().split("T")[0]) });
      d = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    }
    return result;
  }, [minDate, maxDate, dateToX]);

  const LABEL_W = 220;
  const PX_PER_DAY = 3.5;
  const ROW_H = 28;
  const chartWidth = totalDays * PX_PER_DAY;
  const todayX = dateToX(today);

  // Group by stage for display
  const grouped = useMemo(() => {
    const map = {};
    tasks.forEach(t => { if (!map[t.stage]) map[t.stage] = []; map[t.stage].push(t); });
    return STAGES.map(s => ({ stage: s, tasks: map[s] || [] })).filter(g => g.tasks.length);
  }, [tasks]);

  return (
    <div>
      <div style={{ marginBottom:12, display:"flex", gap:8, alignItems:"center" }}>
        <select value={ganttWorkstream} onChange={e => setGanttWorkstream(e.target.value)} style={selectStyle}>
          <option value="All">All Workstreams</option>
          {WORKSTREAMS.map(w => <option key={w} value={w}>{w}</option>)}
        </select>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {Object.entries(statusColors).map(([s, c]) => <span key={s} style={{ fontSize:10, color:c }}>● {s}</span>)}
        </div>
      </div>

      <div style={{ overflowX:"auto", border:"1px solid #1E2D4A", borderRadius:10 }}>
        <div style={{ minWidth: LABEL_W + chartWidth + 40 }}>
          {/* Header: months */}
          <div style={{ display:"flex", borderBottom:"1px solid #1E2D4A", background:"#0D1424" }}>
            <div style={{ width:LABEL_W, flexShrink:0, padding:"6px 12px", fontSize:10, fontWeight:600, color:"#64748B", borderRight:"1px solid #1E2D4A" }}>Task</div>
            <div style={{ flex:1, position:"relative", height:28, overflow:"hidden" }}>
              {months.map((m, i) => (
                <div key={i} style={{ position:"absolute", left: m.offset * PX_PER_DAY, fontSize:9, color:"#64748B", padding:"8px 4px", whiteSpace:"nowrap" }}>{m.label}</div>
              ))}
              {/* Today line header */}
              <div style={{ position:"absolute", left: todayX * PX_PER_DAY, top:0, bottom:0, borderLeft:"1px solid #EF4444", opacity:0.7 }} />
            </div>
          </div>

          {/* Rows */}
          {grouped.map(({ stage, tasks: stageTasks }, gi) => (
            <div key={stage}>
              {/* Stage header */}
              <div style={{ display:"flex", background:`${STAGE_COLORS[STAGES.indexOf(stage)]}18`, borderBottom:"1px solid #1E2D4A" }}>
                <div style={{ width:LABEL_W, flexShrink:0, padding:"5px 12px", fontSize:10, fontWeight:700, color:STAGE_COLORS[STAGES.indexOf(stage)], borderRight:"1px solid #1E2D4A" }}>
                  {STAGE_LABELS[STAGES.indexOf(stage)]}
                </div>
                <div style={{ flex:1, position:"relative", height:22 }}>
                  <div style={{ position:"absolute", left: todayX * PX_PER_DAY, top:0, bottom:0, borderLeft:"1px dashed #EF444444" }} />
                </div>
              </div>
              {/* Task rows */}
              {stageTasks.slice(0, ganttWorkstream !== "All" ? 999 : 20).map((task) => {
                const x = dateToX(task.startDate) * PX_PER_DAY;
                const w = Math.max(task.duration * PX_PER_DAY, 4);
                const barColor = statusColors[task.status] || "#64748B";
                return (
                  <div key={task.id} style={{ display:"flex", borderBottom:"1px solid #1E2D4A11", minHeight:ROW_H }}>
                    <div title={task.task} style={{ width:LABEL_W, flexShrink:0, padding:"5px 12px", fontSize:10, color:"#94A3B8", borderRight:"1px solid #1E2D4A", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", display:"flex", alignItems:"center" }}>
                      {task.task}
                    </div>
                    <div style={{ flex:1, position:"relative", height:ROW_H, background: "#0D1424" }}>
                      {/* Grid lines */}
                      {months.map((m, i) => <div key={i} style={{ position:"absolute", left: m.offset * PX_PER_DAY, top:0, bottom:0, borderLeft:"1px solid #1E2D4A44" }} />)}
                      {/* Today */}
                      <div style={{ position:"absolute", left: todayX * PX_PER_DAY, top:0, bottom:0, borderLeft:"1px dashed #EF444466" }} />
                      {/* Bar */}
                      <div onClick={() => { const statuses = Object.keys(statusColors); const cur = statuses.indexOf(task.status); updateTask(clinic.id, task.id, "status", statuses[(cur+1) % statuses.length]); }}
                        title={`${task.task} | ${task.status} | Click to advance status`}
                        style={{ position:"absolute", left: x, top:5, height:18, width:w, background:barColor, borderRadius:3, cursor:"pointer", opacity:0.85, display:"flex", alignItems:"center", overflow:"hidden" }}>
                        {task.status === "Complete" && <span style={{ fontSize:8, color:"white", padding:"0 3px", fontWeight:700 }}>✓</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
              {ganttWorkstream === "All" && stageTasks.length > 20 && (
                <div style={{ padding:"4px 12px", fontSize:10, color:"#475569", borderBottom:"1px solid #1E2D4A11", background:"#0D1424" }}>
                  +{stageTasks.length - 20} more tasks (filter by workstream to see all)
                </div>
              )}
            </div>
          ))}

          {/* Kickoff / GoLive markers */}
          <div style={{ position:"relative", height:24, background:"#0A0F1E", borderTop:"1px solid #1E2D4A" }}>
            <div style={{ position:"absolute", left:LABEL_W, right:0, height:24 }}>
              {[{ date: clinic.kickoffDate, label:"KO", color:"#60A5FA" }, { date: clinic.goLiveDate, label:"GL", color:"#34D399" }].map(m => {
                const mx = dateToX(m.date) * PX_PER_DAY;
                return (
                  <div key={m.label} style={{ position:"absolute", left:mx, top:0, bottom:0, display:"flex", alignItems:"center" }}>
                    <div style={{ width:1, height:"100%", background:m.color, position:"absolute" }} />
                    <div style={{ background:m.color, color:"white", fontSize:8, fontWeight:700, padding:"2px 4px", borderRadius:3, position:"absolute", top:4, left:3, whiteSpace:"nowrap" }}>{m.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div style={{ fontSize:10, color:"#475569", marginTop:6 }}>💡 Click on a Gantt bar to cycle through statuses.</div>
    </div>
  );
}

const selectStyle = { padding:"6px 10px", background:"#111827", border:"1px solid #1E2D4A", borderRadius:6, color:"#94A3B8", fontSize:12, outline:"none", cursor:"pointer" };
