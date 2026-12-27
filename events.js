// Προσθέτεις γεγονότα ΜΟΝΟ εδώ. Η σειρά καταχώρισης δεν έχει σημασία.
// date: YYYY-MM-DD (έγκυρη ημερομηνία), title: τίτλος, notepad: διαδρομή .txt
const EVENTS = [

  { date: "1943-12-31", title: "Εισαγωγή στην περίοδο", notepad: "notepads/before.txt" },

  { date: "1944-01-01", title: "Συγκρούσεις ΕΛΑΣ και ΕΔΕΣ στις αρχές του 1944", notepad: "notepads/1944-01-01_sygkrouseis_elas_edes.txt" },
  { date: "1944-02-19", title: "Αρχίζουν οι διαπραγματεύσεις στο Μυρόφυλλο", notepad: "notepads/1944-02-19_myrofylo_diapragmatefseis.txt" },
  { date: "1944-02-29", title: "Η Συμφωνία Μυροφύλλου–Πλάκας", notepad: "notepads/1944-02-29_symfonia_plakas.txt" },
  { date: "1944-03-10", title: "Ίδρυση της ΠΕΕΑ", notepad: "notepads/1944-03-10_peea.txt" },
  { date: "1944-04-05", title: "Το κίνημα στις ελληνικές ένοπλες δυνάμεις της Μέσης Ανατολής", notepad: "notepads/1944-04-05_kinima_mesis_anatolis.txt" },
  { date: "1944-04-17", title: "Διάλυση του 5/42 Συντάγματος Ευζώνων και θάνατος του Δημητρίου Ψαρρού", notepad: "notepads/1944-04-17_psarros_542.txt" },
  { date: "1944-04-25", title: "Εκλογές για το Εθνικό Συμβούλιο της ΠΕΕΑ", notepad: "notepads/1944-04-25_ekloges_peea.txt" },
  { date: "1944-05-14", title: "Συνεδριάζει το Εθνικό Συμβούλιο στους Κορυσχάδες", notepad: "notepads/1944-05-14_ethniko_symvoulio_koryschades.txt" },
  { date: "1944-05-20", title: "Διάσκεψη του Λιβάνου", notepad: "notepads/1944-05-20_livanos.txt" },
  { date: "1944-09-13",  title: "Μάχη του Μελιγαλά και εκτελέσεις αιχμαλώτων",  notepad:
 "notepads/1944-09-13_meligalas.txt"},
  { date: "1944-09-26", title: "Η Συμφωνία της Καζέρτας", notepad: "notepads/1944-09-26_symfonia_kazertas.txt" },

  { date: "1944-10-09", title: "Συνάντηση Τσόρτσιλ–Στάλιν και το σημείωμα των 'ποσοστών'", notepad: "notepads/1944-10-09_pososta_moscha.txt" },
  { date: "1944-10-12", title: "Απελευθέρωση της Αθήνας", notepad: "notepads/1944-10-12_apeleftherosi.txt" },
  { date: "1944-10-18", title: "Επιστροφή της κυβέρνησης Παπανδρέου", notepad: "notepads/1944-10-18_papandreou.txt" },
  { date: "1944-12-01", title: "Διαταγή Σκόμπι για την αποστράτευση των ανταρτικών δυνάμεων", notepad: "notepads/1944-12-01_diatagi_skompi.txt" },
  { date: "1944-12-02", title: "Παραίτηση των υπουργών του ΕΑΜ από την κυβέρνηση Εθνικής Ενότητας", notepad: "notepads/1944-12-02_paraitisi_eam.txt" },
  { date: "1944-12-03", title: "Διαδήλωση και αιματοχυσία στο Σύνταγμα", notepad: "notepads/1944-12-03_syntagma.txt" },
  { date: "1944-12-04", title: "Κλιμάκωση των Δεκεμβριανών", notepad: "notepads/1944-12-04_dekemvriana.txt" },
  { date: "1944-12-06", title: "Έναρξη της μάχης στο Σύνταγμα Χωροφυλακής Μακρυγιάννη", notepad: "notepads/1944-12-06_makrygianni.txt" },
{ date: "1944-12-25", title: "Άφιξη του Ουίνστον Τσόρτσιλ στην Αθήνα", notepad: "notepads/1944-12-25_churchill_athina.txt" },
  
  { date: "1945-01-03", title: "Ανάληψη της πρωθυπουργίας από τον Νικόλαο Πλαστήρα", notepad: "notepads/1945-01-03_plastiras.txt" },
  { date: "1945-01-05", title: "Αποχώρηση του ΕΛΑΣ από την Αθήνα", notepad: "notepads/1945-01-05_apochorisi_elas_athina.txt" },
  { date: "1945-01-11", title: "Ανακωχή και τέλος των μαχών των Δεκεμβριανών", notepad: "notepads/1945-01-11_anakohi.txt" },
  { date: "1945-02-12", title: "Υπογραφή της Συμφωνίας της Βάρκιζας", notepad: "notepads/1945-02-12_varkiza.txt" },
  { date: "1945-02-28", title: "Αφοπλισμός και αποστράτευση του ΕΛΑΣ", notepad: "notepads/1945-02-28_afoplismos.txt" },
  { date: "1945-03-01", title: "Κλιμάκωση της «Λευκής Τρομοκρατίας»", notepad: "notepads/1945-03-01_lefki_tromokratia.txt" },
  { date: "1945-04-24", title: "Μετασχηματισμός του ΕΑΜ σε πολιτικό συνασπισμό", notepad: "notepads/1945-04-24_eam_politikos_synaspismos.txt" },
  { date: "1945-05-29", title: "Επιστροφή του Νίκου Ζαχαριάδη στην Αθήνα", notepad: "notepads/1945-05-29_zachariadis.txt" },
  { date: "1945-06-16", title: "Θάνατος του Άρη Βελουχιώτη", notepad: "notepads/1945-06-16_velouchiotis.txt" },
  { date: "1945-10-01", title: "7ο Συνέδριο του ΚΚΕ", notepad: "notepads/1945-10-01_7o_synedrio.txt" },

  { date: "1946-02-12", title: "2η Ολομέλεια του ΚΚΕ", notepad: "notepads/1946-02-12_olomeleia.txt" },
  { date: "1946-03-30", title: "Επίθεση στο Λιτόχωρο", notepad: "notepads/1946-03-30_litochoro.txt" },
  { date: "1946-03-31", title: "Βουλευτικές εκλογές και αποχή της Αριστεράς", notepad: "notepads/1946-03-31_ekloges.txt" },
  { date: "1946-09-01", title: "Δημοψήφισμα για τη μοναρχία", notepad: "notepads/1946-09-01_dimopsifisma.txt" },
  { date: "1946-10-28", title: "Γενικό Αρχηγείο Ανταρτών", notepad: "notepads/1946-10-28_archigeio.txt" },
  { date: "1946-12-19", title: "Απόφαση 15 του ΟΗΕ", notepad: "notepads/1946-12-19_ohe.txt" },
  { date: "1946-12-27", title: "Ονομασία Δημοκρατικός Στρατός Ελλάδας", notepad: "notepads/1946-12-27_dse.txt" },
  { date: "1950-01-01", title: "Καταληκτικό γεγονός", notepad: "notepads/after.txt" },

  { date: "1947-02-21", title: "Η Βρετανία δηλώνει αδυναμία συνέχισης της βοήθειας", notepad: "notepads/1947-02-21_vretaniki_voitheia.txt" },
  { date: "1947-03-12", title: "Εξαγγελία του Δόγματος Τρούμαν", notepad: "notepads/1947-03-12_dogma_truman.txt" },
  { date: "1947-04-01", title: "Μεγάλες κυβερνητικές εκκαθαριστικές επιχειρήσεις", notepad: "notepads/1947-04-01_therines_epixeiriseis.txt" },
  { date: "1947-04-01", title: "Θάνατος του Γεωργίου Β΄ και ανάρρηση του Παύλου", notepad: "notepads/1947-04-01_thanatos_georgiou.txt" },
  { date: "1947-05-22", title: "Αμερικανικός νόμος βοήθειας προς Ελλάδα και Τουρκία", notepad: "notepads/1947-05-22_amerikaniki_voitheia.txt" },
  { date: "1947-09-11", title: "3η Ολομέλεια της ΚΕ του ΚΚΕ και σχέδιο «Λίμνες»", notepad: "notepads/1947-09-11_triti_olomeleia.txt" },
  { date: "1947-09-07", title: "Κυβέρνηση συνεργασίας υπό τον Θεμιστοκλή Σοφούλη", notepad: "notepads/1947-09-07_sofoulis.txt" },
  { date: "1947-10-21", title: "Απόφαση 109 (II) της Γενικής Συνέλευσης του ΟΗΕ", notepad: "notepads/1947-10-21_ohe.txt" },
  { date: "1947-12-24", title: "Συγκρότηση Προσωρινής Δημοκρατικής Κυβέρνησης", notepad: "notepads/1947-12-24_prosorini_kyvernisi.txt" },
  { date: "1947-12-25", title: "Έναρξη της Μάχης της Κόνιτσας", notepad: "notepads/1947-12-25_maxi_konitsas.txt" },
  { date: "1947-12-27", title: "Αναγκαστικός Νόμος 509: το ΚΚΕ και το ΕΑΜ εκτός νόμου", notepad: "notepads/1947-12-27_nomos_509.txt" },

  { date: "1948-03-01", title: "Μετακινήσεις παιδιών από τις εμπόλεμες περιοχές", notepad: "notepads/1948-03-01_paidia.txt" },
  { date: "1948-05-01", title: "Δολοφονία του υπουργού Δικαιοσύνης Χρήστου Λαδά", notepad: "notepads/1948-05-01_ladas.txt" },
  { date: "1948-06-14", title: "Έναρξη της επιχείρησης «Κορωνίς» στον Γράμμο", notepad: "notepads/1948-06-14_koronis.txt" },
  { date: "1948-06-28", title: "Ρήξη Τίτο και Στάλιν", notepad: "notepads/1948-06-28_tito_stalin.txt" },
  { date: "1948-08-20", title: "Απαγκίστρωση του ΔΣΕ από τον Γράμμο προς το Βίτσι", notepad: "notepads/1948-08-20_grammos_vitsi.txt" },
  { date: "1948-09-09", title: "Μάχες στο Μάλι Μάδι", notepad: "notepads/1948-09-09_mali_madi.txt" },

  { date: "1949-01-21", title: "Κατάληψη του Καρπενησίου από τον ΔΣΕ", notepad: "notepads/1949-01-21_karpenisi.txt" },
  { date: "1949-01-30", title: "5η Ολομέλεια της Κεντρικής Επιτροπής του ΚΚΕ", notepad: "notepads/1949-01-30_kke_olomeleia.txt" },
  { date: "1949-02-12", title: "Μάχη της Φλώρινας", notepad: "notepads/1949-02-12_florina.txt" },
  { date: "1949-07-10", title: "Ανακοίνωση Τίτο για το κλείσιμο των συνόρων", notepad: "notepads/1949-07-10_tito_synora.txt" },
  { date: "1949-08-02", title: "Έναρξη της επιχείρησης «Πυρσός»", notepad: "notepads/1949-08-02_pyrsos.txt" },
  { date: "1949-08-16", title: "Πτώση των θέσεων του ΔΣΕ στο Βίτσι", notepad: "notepads/1949-08-16_vitsi.txt" },
  { date: "1949-08-30", title: "Τελικές μάχες στον Γράμμο και στρατιωτική ήττα του ΔΣΕ", notepad: "notepads/1949-08-30_grammos.txt" },
  { date: "1949-10-16", title: "Ανακοίνωση του ΚΚΕ για παύση των ένοπλων επιχειρήσεων", notepad: "notepads/1949-10-16_paysi.txt" }

];
