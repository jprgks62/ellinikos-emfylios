// Θεματικός κατάλογος. Τα .txt παραμένουν στον φάκελο notepads/.
// Αν ένα όνομα αρχείου διαφέρει, αλλάζουμε μόνο την τιμή notepad.
const ARCHIVE = {
  organizations: [
    { title: 'ΕΑΜ / ΕΛΑΣ',  detail: 'Εθνικό Απελευθερωτικό Μέτωπο – Ελληνικός Λαϊκός Απελευθερωτικός Στρατός',
      notepad: 'notepads/ΕΑΜ–ΕΛΑΣ.txt'},
    { title: 'ΕΔΕΣ', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/ΕΔΕΣ.txt' },
    { title: 'ΕΚΚΑ', detail: 'Εθνική και Κοινωνική Απελευθέρωση', notepad: 'notepads/ΕΚΚΑ.txt' },
    { title: 'ΠΕΑΝ', detail: 'Πανελλήνιος Ένωσις Αγωνιζομένων Νέων', notepad: 'notepads/ΠΕΑΝ.txt' },
    { title: 'Ρ.Α.Ν.', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/ΡΑΝ.txt' },
    { title: 'Ιερά Ταξιαρχία', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/Ιερά Ταξιαρχία.txt' },
    { title: 'Όμηρος', detail: 'Εθνική Οργάνωση Πληροφοριών', notepad: 'notepads/Όμηρος.txt' },
    { title: 'Εθνική Δράση', detail: 'Αντιστασιακή οργάνωση', notepad: 'notepads/Eθνική Δράση.txt' },
    { title: 'ΕΟΚ', detail: 'Εθνική Οργάνωση Κρήτης', notepad: 'notepads/ΕΟΚ.txt' },
    { title: 'ΥΒΕ / ΠΑΟ', detail: 'Οργανώσεις της Μακεδονίας', notepad: 'notepads/ΥΒΕ_ΠΑΟ.txt' },
    { title: 'Οργάνωση Χ', detail: 'Οργανώσεις της Μακεδονίας', notepad: 'notepads/Οργάνωση Χ.txt' },
    { title: 'Τάγματα Ασφαλείας', detail: 'Οργανώσεις της Μακεδονίας', notepad: 'notepads/Τάγματα Ασφαλείας.txt' }, 
    { title: 'Γερμανοτσολιάδες', detail: 'Οργανώσεις της Μακεδονίας', notepad: 'notepads/germanotsoliades.txt' }
  ],
  people: [
    { title: 'Άρης Βελουχιώτης', detail: 'Βιογραφία', notepad: 'notepads/Άρης Βελουχιώτης.txt' },
    { title: 'Μάρκος Βαφειάδης', detail: 'Βιογραφία', notepad: 'notepads/Μάρκος Βαφειάδης.txt' },
    { title: 'Δημήτριος Ψαρρός', detail: 'Βιογραφία', notepad: 'notepads/Ψαρρος.txt' },
    { title: 'Νίκος Ζαχαριάδης', detail: 'Βιογραφία', notepad: 'notepads/Νίκος Ζαχαριάδης.txt' },
    { title: 'Στέφανος Σαράφης', detail: 'Βιογραφία', notepad: 'notepads/Στέφανος Σαράφης.txt' },
    
    { title: 'Γεώργιος Γρίβας', detail: 'Βιογραφία', notepad: 'notepads/Γεωργιος Γρίβας.txt' },
    { title: 'Ναπολέων Ζέρβας', detail: 'Βιογραφία', notepad: 'notepads/Ναπολέων Ζέρβας.txt' },
    { title: 'Αντών Τσαούς', detail: 'Βιογραφία', notepad: 'notepads/Αντων Τσαους.txt' }
  ],
  topics: [
    { title: 'Δοσιλογισμός', detail: 'Ο δοσιλογισμός στην Ελλάδα, 1941–1949', notepad: 'notepads/Δοσιλογισμός.txt' },
    { title: 'Σοβιετική Ένωση και Ελληνικός Εμφύλιος 1944–1949', detail: 'Ο ρόλος και η στάση της ανά έτος',
      notepad: 'notepads/Σοβιετική Ένωση και Ελληνικός Εμφύλιος.txt' },
    { title: 'Λαϊκά δικαστήρια', detail: 'Δημιουργία και οργάνωση',  notepad: 'notepads/Laika_Dikastiria.txt' },
    { title: 'Η αποχή', detail: 'του ΚΚΕ από τις εκλογές του 1944',  notepad: 'notepads/Αποχή ΚΚΕ 1944.txt' },
     { title: 'Η στάση του ΚΚΕ απέναντι στην αποχή', detail: 'αργότερα',  
      notepad: 'notepads/Η στάση του ΚΚΕ απέναντι στην αποχή.txt' }
  ],
  sources: [
    { title: 'Βιβλιογραφία – Ιστορικές Πηγές', detail: 'Βιβλιογραφία της ιστοσελίδας',
      notepad: 'notepads/vivliografia_ellinikou_emfyliou.txt' }
  ]
};
