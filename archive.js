// Θεματικός κατάλογος. Τα .txt παραμένουν στον φάκελο notepads/.
// Αν ένα όνομα αρχείου διαφέρει, αλλάζουμε μόνο την τιμή notepad.
const ARCHIVE = {
  organizations: [
    { title: 'ΕΑΜ / ΕΛΑΣ',  detail: 'Εθνικό Απελευθερωτικό Μέτωπο – Ελληνικός Λαϊκός Απελευθερωτικός Στρατός',
      notepad: 'notepads/eam_elas_istoria.txt'},
    { title: 'ΕΔΕΣ', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/edes_istoria.txt' },
    { title: 'ΕΚΚΑ', detail: 'Εθνική και Κοινωνική Απελευθέρωση', notepad: 'notepads/ekka.txt' },
    { title: 'ΠΕΑΝ', detail: 'Πανελλήνιος Ένωσις Αγωνιζομένων Νέων', notepad: 'notepads/pean_istoria.txt' },
    { title: 'ΡΑΝ', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/ran_istoria.txt' },
    { title: 'Ιερά Ταξιαρχία', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/iera_taxiarchia_istoria.txt' },
    { title: 'Όμηρος', detail: 'Εθνική Οργάνωση Πληροφοριών', notepad: 'notepads/omiros_istoria.txt' },
    { title: 'Εθνική Δράση', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/ethniki_drasi_istoria.txt' },
    { title: 'ΕΟΚ', detail: 'Εθνική Οργάνωση Κρήτης', notepad: 'notepads/eok_istoria.txt' },
    { title: 'ΥΒΕ / ΠΑΟ', detail: 'Οργανώσεις της Μακεδονίας', notepad: 'notepads/yve_pao_istoria.txt' }
  ],
  people: [
    { title: 'Άρης Βελουχιώτης', detail: 'Βιογραφία', notepad: 'notepads/aris_velouchiotis_biografia.txt' },
    { title: 'Μάρκος Βαφειάδης', detail: 'Βιογραφία', notepad: 'notepads/markos_vafiadis_biografia_diorthomeni.txt' },
    { title: 'Δημήτριος Ψαρρός', detail: 'Βιογραφία', notepad: 'notepads/psarros.txt' }
  ],
  topics: [
    { title: 'Δοσίλογοι', detail: 'Ο δοσιλογισμός στην Ελλάδα, 1941–1949', notepad: 'notepads/dosilogismos_ellada_1941_1949.txt' },
    { title: 'Σοβιετική Ένωση και Ελληνικός Εμφύλιος 1944–1949', detail: 'Ο ρόλος και η στάση της Σοβιετικής Ένωσης ανά έτος', notepad: 'notepads/sovietiki_enosi_ellinikos_emfylios_1944_1949.txt' }
  ],
  sources: [
    { title: 'Βιβλιογραφία – Ιστορικές Πηγές', detail: 'Βιβλιογραφία της ιστοσελίδας', notepad: 'notepads/vivliografia_ellinikou_emfyliou.txt' }
  ]
};
