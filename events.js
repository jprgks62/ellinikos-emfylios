// Προσθέτεις γεγονότα ΜΟΝΟ εδώ. Η σειρά καταχώρισης δεν έχει σημασία.
// date: YYYY-MM-DD (έγκυρη ημερομηνία), title: τίτλος, notepad: διαδρομή .txt
const EVENTS = [

  { date: "1943-12-31", title: "Εισαγωγή στην περίοδο", notepad: "notepads/before.txt" },

  { date: "1944-03-10", title: "Ίδρυση της ΠΕΕΑ", notepad: "notepads/1944-03-10_peea.txt" },
  { date: "1944-05-20", title: "Διάσκεψη του Λιβάνου", notepad: "notepads/1944-05-20_livanos.txt" },
  { date: "1944-09-26", title: "Συμφωνία της Καζέρτας", notepad: "notepads/1944-09-26_kazerta.txt" },
  { date: "1944-10-12", title: "Απελευθέρωση της Αθήνας", notepad: "notepads/1944-10-12_apeleftherosi.txt" },
  { date: "1944-10-18", title: "Επιστροφή της κυβέρνησης Παπανδρέου", notepad: "notepads/1944-10-18_papandreou.txt" },
  { date: "1944-12-03", title: "Διαδήλωση και αιματοχυσία στο Σύνταγμα", notepad: "notepads/1944-12-03_syntagma.txt" },
  { date: "1944-12-04", title: "Κλιμάκωση των Δεκεμβριανών", notepad: "notepads/1944-12-04_dekemvriana.txt" },

  { date: "1945-01-03", title: "Ανάληψη της πρωθυπουργίας από τον Νικόλαο Πλαστήρα", notepad: "notepads/1945-01-03_plastiras.txt" },
  { date: "1945-01-11", title: "Ανακωχή και τέλος των μαχών των Δεκεμβριανών", notepad: "notepads/1945-01-11_anakohi.txt" },
  { date: "1945-02-12", title: "Υπογραφή της Συμφωνίας της Βάρκιζας", notepad: "notepads/1945-02-12_varkiza.txt" },
  { date: "1945-02-28", title: "Αφοπλισμός και αποστράτευση του ΕΛΑΣ", notepad: "notepads/1945-02-28_afoplismos.txt" },
  { date: "1945-03-01", title: "Κλιμάκωση της «Λευκής Τρομοκρατίας»", notepad: "notepads/1945-03-01_lefki_tromokratia.txt" },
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
  { date: "1947-05-22", title: "Αμερικανικός νόμος βοήθειας προς Ελλάδα και Τουρκία", notepad: "notepads/1947-05-22_amerikaniki_voitheia.txt" },
  { date: "1947-09-07", title: "Κυβέρνηση συνεργασίας υπό τον Θεμιστοκλή Σοφούλη", notepad: "notepads/1947-09-07_sofoulis.txt" },
  { date: "1947-10-21", title: "Απόφαση 109 (II) της Γενικής Συνέλευσης του ΟΗΕ", notepad: "notepads/1947-10-21_ohe.txt" },
  { date: "1947-12-24", title: "Συγκρότηση Προσωρινής Δημοκρατικής Κυβέρνησης", notepad: "notepads/1947-12-24_prosorini_kyvernisi.txt" },
  { date: "1947-12-27", title: "Αναγκαστικός Νόμος 509: το ΚΚΕ και το ΕΑΜ εκτός νόμου", notepad: "notepads/1947-12-27_nomos_509.txt" },

];
