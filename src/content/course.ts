import type { Lesson, Unit } from '../types.ts'
import { sa } from './helpers.ts'

export const UNITS: Unit[] = [
  {
    id: 'unit-1',
    title: 'First Steps & Hindi Bridges',
    description:
      'Greetings, full Sanskrit vowels, visarga, halanta, and a simple self-introduction.',
    lessonIds: ['u1-l1', 'u1-l2', 'u1-l3'],
  },
  {
    id: 'unit-2',
    title: 'Everyday Actions & Verbs',
    description:
      'Present-tense endings, spoken sentences, and Hindi-to-Sanskrit verb agreement.',
    lessonIds: ['u2-l1', 'u2-l2', 'u2-l3'],
  },
  {
    id: 'unit-3',
    title: 'Nouns, Objects & Classical Roots',
    description:
      'Three genders, subject and object cases, first sandhi, and a short reading.',
    lessonIds: ['u3-l1', 'u3-l2', 'u3-l3'],
  },
]

export const LESSONS: Lesson[] = [
  {
    id: 'u1-l1',
    unitId: 'unit-1',
    title: 'First greetings',
    subtitle: 'नमस्ते, सुप्रभातम्, and thank-you phrases',
    vocabIds: [
      'namaste',
      'suprabhatam',
      'shubharatrih',
      'dhanyavadah',
      'svagatam',
      'punarmilamah',
    ],
    exercises: [
      {
        id: 'u1-l1-e1',
        type: 'multiple_choice',
        prompt: 'What does this greeting mean?',
        promptSanskrit: sa('नमस्ते', 'Hello', 'namaste', 'Same as Hindi नमस्ते.'),
        options: [
          { id: 'a', label: 'Hello' },
          { id: 'b', label: 'Thank you' },
          { id: 'c', label: 'Good night' },
          { id: 'd', label: 'See you again' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'नमस्ते is the same word you already use in Hindi. In Sanskrit, pronounce every vowel: na-mas-te.',
        audioId: 'namaste',
      },
      {
        id: 'u1-l1-e2',
        type: 'listen_select',
        prompt: 'Listen, then tap the greeting you hear.',
        audioId: 'suprabhatam',
        spoken: sa(
          'सुप्रभातम्',
          'Good morning',
          'suprabhātam',
          'Hindi सुप्रभात drops the final म्.',
        ),
        options: [
          {
            id: 'a',
            sanskrit: sa('सुप्रभातम्', 'Good morning', 'suprabhātam', 'Good morning'),
          },
          {
            id: 'b',
            sanskrit: sa('शुभरात्रिः', 'Good night', 'śubharātriḥ', 'Good night'),
          },
          {
            id: 'c',
            sanskrit: sa('धन्यवादः', 'Thank you', 'dhanyavādaḥ', 'Thank you'),
          },
          {
            id: 'd',
            sanskrit: sa('स्वागतम्', 'Welcome', 'svāgatam', 'Welcome'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi often says सुप्रभात. Sanskrit सुप्रभातम् keeps the final म्, so the greeting ends with a closed m.',
      },
      {
        id: 'u1-l1-e3',
        type: 'pair_match',
        prompt: 'Match each Sanskrit greeting with its English meaning.',
        pairs: [
          {
            id: 'p1',
            left: sa('नमस्ते', 'Hello', 'namaste', 'Hello'),
            right: 'Hello',
          },
          {
            id: 'p2',
            left: sa('धन्यवादः', 'Thank you', 'dhanyavādaḥ', 'Thank you'),
            right: 'Thank you',
          },
          {
            id: 'p3',
            left: sa('स्वागतम्', 'Welcome', 'svāgatam', 'Welcome'),
            right: 'Welcome',
          },
          {
            id: 'p4',
            left: sa('शुभरात्रिः', 'Good night', 'śubharātriḥ', 'Good night'),
            right: 'Good night',
          },
        ],
        hindiBridgeTip:
          'धन्यवादः and स्वागतम् look close to Hindi धन्यवाद and स्वागत. Sanskrit keeps the case ending that Hindi usually drops.',
      },
      {
        id: 'u1-l1-e4',
        type: 'tile_build',
        prompt: 'Build the Sanskrit word for “thank you.”',
        tiles: ['ध', 'न्य', 'वा', 'दः', 'मः', 'ते'],
        answer: ['ध', 'न्य', 'वा', 'दः'],
        answerText: sa(
          'धन्यवादः',
          'Thank you',
          'dhanyavādaḥ',
          'Hindi धन्यवाद deletes the last अ.',
        ),
        hindiBridgeTip:
          'Hindi धन्यवाद is pronounced dhanyavād. Sanskrit धन्यवादः keeps the last अ and visarga ः, so say dhanya-vā-da-ḥ.',
        audioId: 'dhanyavadah',
      },
      {
        id: 'u1-l1-e5',
        type: 'multiple_choice',
        prompt: 'Choose the Sanskrit for “good night.”',
        options: [
          {
            id: 'a',
            label: 'शुभरात्रिः',
            sanskrit: sa('शुभरात्रिः', 'Good night', 'śubharātriḥ', 'Good night'),
          },
          {
            id: 'b',
            label: 'सुप्रभातम्',
            sanskrit: sa('सुप्रभातम्', 'Good morning', 'suprabhātam', 'Good morning'),
          },
          {
            id: 'c',
            label: 'पुनर्मिलामः',
            sanskrit: sa('पुनर्मिलामः', 'See you again', 'punarmilāmaḥ', 'See you again'),
          },
          {
            id: 'd',
            label: 'नमस्ते',
            sanskrit: sa('नमस्ते', 'Hello', 'namaste', 'Hello'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi शुभ रात्रि drops the ending. Sanskrit शुभरात्रिः keeps इ and adds visarga, a light breath after the vowel.',
      },
      {
        id: 'u1-l1-e6',
        type: 'multiple_choice',
        prompt: 'पुनर्मिलामः is the usual spoken way to say…',
        promptSanskrit: sa(
          'पुनर्मिलामः',
          'See you again',
          'punarmilāmaḥ',
          'we meet again',
        ),
        options: [
          { id: 'a', label: 'See you again' },
          { id: 'b', label: 'Good morning' },
          { id: 'c', label: 'What is your name?' },
          { id: 'd', label: 'I am a student' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi फिर मिलेंगे. पुनः means “again,” and मिलामः means “we meet.” The ending -मः is the “we” form.',
        audioId: 'punarmilamah',
      },
    ],
  },
  {
    id: 'u1-l2',
    unitId: 'unit-1',
    title: 'Sounds Hindi drops',
    subtitle: 'Schwa, visarga ः, and halanta ्',
    vocabIds: ['ramah', 'shivah', 'guruh', 'tat', 'namah', 'asti'],
    exercises: [
      {
        id: 'u1-l2-e1',
        type: 'multiple_choice',
        prompt: 'How should you pronounce रामः?',
        promptSanskrit: sa('रामः', 'Rama', 'rāmaḥ', 'Hindi राम is rām.'),
        options: [
          { id: 'a', label: 'rā-ma-ḥ, with the last अ spoken' },
          { id: 'b', label: 'rām, like Hindi राम' },
          { id: 'c', label: 'rāma only, ignoring ः' },
          { id: 'd', label: 'ram, with both vowels shortened' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi deletes the final schwa, so राम sounds like rām. Sanskrit never drops that अ: रामः is rā-ma, then a light visarga breath.',
        audioId: 'ramah',
      },
      {
        id: 'u1-l2-e2',
        type: 'listen_select',
        prompt: 'Listen for the visarga ending.',
        audioId: 'shivah',
        spoken: sa('शिवः', 'Shiva', 'śivaḥ', 'Hindi शिव is śiv.'),
        options: [
          { id: 'a', sanskrit: sa('शिवः', 'Shiva', 'śivaḥ', 'Shiva') },
          { id: 'b', sanskrit: sa('रामः', 'Rama', 'rāmaḥ', 'Rama') },
          { id: 'c', sanskrit: sa('गुरुः', 'Teacher', 'guruḥ', 'Teacher') },
          { id: 'd', sanskrit: sa('नमः', 'Salutation', 'namaḥ', 'Salutation') },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Visarga ः is not a full ह. It is a short echo of the vowel before it. शिवः ends śi-va plus that breath.',
      },
      {
        id: 'u1-l2-e3',
        type: 'pair_match',
        prompt: 'Match the Sanskrit form with the sound note.',
        pairs: [
          {
            id: 'p1',
            left: sa('रामः', 'Rama', 'rāmaḥ', 'full schwa'),
            right: 'rā-ma-ḥ',
          },
          {
            id: 'p2',
            left: sa('तत्', 'That', 'tat', 'halanta'),
            right: 'tat, not tata',
          },
          {
            id: 'p3',
            left: sa('गुरुः', 'Teacher', 'guruḥ', 'visarga'),
            right: 'guru + light ḥ',
          },
          {
            id: 'p4',
            left: sa('अस्ति', 'Is', 'asti', 'opening अ'),
            right: 'as-ti, like Hindi है',
          },
        ],
        hindiBridgeTip:
          'Halanta ् cancels the inherent अ. तत् is tat. Without halanta, त would be read ta.',
      },
      {
        id: 'u1-l2-e4',
        type: 'tile_build',
        prompt: 'Build the word that means “that,” with halanta on the last letter.',
        tiles: ['त', 'त्', 'ः', 'म'],
        answer: ['त', 'त्'],
        answerText: sa('तत्', 'That', 'tat', 'Halanta stops the last अ.'),
        hindiBridgeTip:
          'तत् uses halanta ् on the second त. The first त keeps its अ, so the word is tat, not tata.',
        audioId: 'tat',
      },
      {
        id: 'u1-l2-e5',
        type: 'multiple_choice',
        prompt: 'Which mark is visarga?',
        options: [
          { id: 'a', label: 'ः' },
          { id: 'b', label: '्' },
          { id: 'c', label: 'ं' },
          { id: 'd', label: 'ँ' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'ः is visarga. ् is halanta. ं is anusvara, the nasal you already know from Hindi अहं and संस्कृत.',
      },
      {
        id: 'u1-l2-e6',
        type: 'multiple_choice',
        prompt: 'नमः is the first part of which greeting?',
        promptSanskrit: sa('नमः', 'Salutation', 'namaḥ', 'na-ma-ḥ'),
        options: [
          { id: 'a', label: 'नमस्ते' },
          { id: 'b', label: 'सुप्रभातम्' },
          { id: 'c', label: 'धन्यवादः' },
          { id: 'd', label: 'स्वागतम्' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'नमस्ते comes from नमः + ते. The visarga of नमः becomes स् before त, which is your first look at sandhi.',
        audioId: 'namah',
      },
    ],
  },
  {
    id: 'u1-l3',
    unitId: 'unit-1',
    title: 'Introducing yourself',
    subtitle: 'अहं … अस्मि and मम नाम',
    vocabIds: [
      'aham',
      'asmi',
      'mama',
      'nama',
      'chhatrah',
      'chhatra',
      'kim',
      'bhavatah',
    ],
    exercises: [
      {
        id: 'u1-l3-e1',
        type: 'multiple_choice',
        prompt: 'अहं छात्रः अस्मि means…',
        promptSanskrit: sa(
          'अहं छात्रः अस्मि।',
          'I am a student.',
          'ahaṃ chātraḥ asmi',
          'मैं छात्र हूँ।',
        ),
        options: [
          { id: 'a', label: 'I am a student.' },
          { id: 'b', label: 'You are a teacher.' },
          { id: 'c', label: 'My name is Rama.' },
          { id: 'd', label: 'He reads a book.' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi मैं छात्र हूँ. Sanskrit uses अहम् “I” and अस्मि “am.” Before छ, अहम् becomes अहं.',
      },
      {
        id: 'u1-l3-e2',
        type: 'tile_build',
        prompt: 'Build: I am a student. (male speaker)',
        tiles: ['अहं', 'छात्रः', 'अस्मि', 'छात्रा', 'अस्ति'],
        answer: ['अहं', 'छात्रः', 'अस्मि'],
        answerText: sa(
          'अहं छात्रः अस्मि',
          'I am a student.',
          'ahaṃ chātraḥ asmi',
          'मैं छात्र हूँ।',
        ),
        hindiBridgeTip:
          'Hindi हूँ sits at the end, and Sanskrit अस्मि does the same. छात्रः keeps visarga because it is the naming form.',
      },
      {
        id: 'u1-l3-e3',
        type: 'listen_select',
        prompt: 'Listen, then choose the sentence you hear.',
        audioId: 'asmi',
        spoken: sa('अहं छात्रा अस्मि', 'I am a student.', 'ahaṃ chātrā asmi', 'मैं छात्रा हूँ।'),
        options: [
          {
            id: 'a',
            sanskrit: sa('अहं छात्रा अस्मि', 'I am a student.', 'ahaṃ chātrā asmi', 'female student'),
          },
          {
            id: 'b',
            sanskrit: sa('अहं छात्रः अस्मि', 'I am a student.', 'ahaṃ chātraḥ asmi', 'male student'),
          },
          {
            id: 'c',
            sanskrit: sa('मम नाम सीता अस्ति', 'My name is Sita.', 'mama nāma sītā asti', 'my name'),
          },
          {
            id: 'd',
            sanskrit: sa('भवतः नाम किम्', 'What is your name?', 'bhavataḥ nāma kim', 'your name'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'छात्रा is feminine, like Hindi छात्रा. The verb अस्मि stays the same for a male or female speaker.',
      },
      {
        id: 'u1-l3-e4',
        type: 'pair_match',
        prompt: 'Match the introduction words.',
        pairs: [
          {
            id: 'p1',
            left: sa('अहम्', 'I', 'aham', 'मैं'),
            right: 'I',
          },
          {
            id: 'p2',
            left: sa('मम', 'My', 'mama', 'मेरा'),
            right: 'My',
          },
          {
            id: 'p3',
            left: sa('नाम', 'Name', 'nāma', 'नाम'),
            right: 'Name',
          },
          {
            id: 'p4',
            left: sa('किम्', 'What', 'kim', 'क्या'),
            right: 'What',
          },
        ],
        hindiBridgeTip:
          'मम does not change like Hindi मेरा / मेरी. Say मम नाम for both “my name,” whether the speaker is male or female.',
      },
      {
        id: 'u1-l3-e5',
        type: 'multiple_choice',
        prompt: 'How do you politely ask a man “What is your name?”',
        options: [
          {
            id: 'a',
            label: 'भवतः नाम किम्?',
            sanskrit: sa('भवतः नाम किम्?', 'What is your name?', 'bhavataḥ nāma kim?', 'आपका नाम क्या है?'),
          },
          {
            id: 'b',
            label: 'मम नाम किम्?',
            sanskrit: sa('मम नाम किम्?', 'What is my name?', 'mama nāma kim?', 'मेरा नाम क्या है?'),
          },
          {
            id: 'c',
            label: 'अहं छात्रः अस्मि।',
            sanskrit: sa('अहं छात्रः अस्मि।', 'I am a student.', 'ahaṃ chātraḥ asmi', 'मैं छात्र हूँ।'),
          },
          {
            id: 'd',
            label: 'सुप्रभातम्।',
            sanskrit: sa('सुप्रभातम्।', 'Good morning.', 'suprabhātam', 'सुप्रभात'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi आपका नाम क्या है? भवतः is polite “your” for a man. किम् is “what,” close to Hindi क्या in meaning.',
      },
      {
        id: 'u1-l3-e6',
        type: 'tile_build',
        prompt: 'Build: My name is Sita.',
        tiles: ['मम', 'नाम', 'सीता', 'अस्ति', 'अस्मि', 'किम्'],
        answer: ['मम', 'नाम', 'सीता', 'अस्ति'],
        answerText: sa(
          'मम नाम सीता अस्ति',
          'My name is Sita.',
          'mama nāma sītā asti',
          'मेरा नाम सीता है।',
        ),
        hindiBridgeTip:
          'Hindi है matches Sanskrit अस्ति. अस्मि would mean “I am,” so the name sentence uses अस्ति.',
      },
    ],
  },
  {
    id: 'u2-l1',
    unitId: 'unit-2',
    title: 'I read, she reads',
    subtitle: 'पठामि, पठसि, पठति',
    vocabIds: ['pathati', 'pathami', 'pathasi', 'pustakam', 'samskritam'],
    exercises: [
      {
        id: 'u2-l1-e1',
        type: 'multiple_choice',
        prompt: 'पठामि means…',
        promptSanskrit: sa('पठामि', 'I read', 'paṭhāmi', 'पढ़ता हूँ / पढ़ती हूँ'),
        options: [
          { id: 'a', label: 'I read' },
          { id: 'b', label: 'You read' },
          { id: 'c', label: 'He reads' },
          { id: 'd', label: 'They read' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi changes पढ़ता हूँ / पढ़ती हूँ with the speaker’s gender. Sanskrit पठामि stays the same. The ending -मि means “I.”',
        audioId: 'pathami',
      },
      {
        id: 'u2-l1-e2',
        type: 'pair_match',
        prompt: 'Match each verb ending with its person.',
        pairs: [
          {
            id: 'p1',
            left: sa('पठामि', 'I read', 'paṭhāmi', '-मि = I'),
            right: 'I read',
          },
          {
            id: 'p2',
            left: sa('पठसि', 'You read', 'paṭhasi', '-सि = you'),
            right: 'You read',
          },
          {
            id: 'p3',
            left: sa('पठति', 'He/she reads', 'paṭhati', '-ति = he/she'),
            right: 'He / she reads',
          },
          {
            id: 'p4',
            left: sa('पुस्तकम्', 'Book', 'pustakam', 'किताब'),
            right: 'Book',
          },
        ],
        hindiBridgeTip:
          'Learn the three endings as a set: -मि I, -सि you, -ति he/she. Hindi needs हूँ / हो / है; Sanskrit packs the person into the verb.',
      },
      {
        id: 'u2-l1-e3',
        type: 'listen_select',
        prompt: 'Listen and choose the verb you hear.',
        audioId: 'pathati',
        spoken: sa('पठति', 'He/she reads', 'paṭhati', 'पढ़ता है'),
        options: [
          { id: 'a', sanskrit: sa('पठति', 'He/she reads', 'paṭhati', 'reads') },
          { id: 'b', sanskrit: sa('पठामि', 'I read', 'paṭhāmi', 'I read') },
          { id: 'c', sanskrit: sa('पठसि', 'You read', 'paṭhasi', 'you read') },
          { id: 'd', sanskrit: sa('गच्छति', 'He/she goes', 'gacchati', 'goes') },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'पठति does not become पठति for सा and something else for सः. Gender lives on the pronoun, not on this verb.',
      },
      {
        id: 'u2-l1-e4',
        type: 'tile_build',
        prompt: 'Build: I read Sanskrit.',
        tiles: ['अहं', 'संस्कृतम्', 'पठामि', 'पठति', 'पुस्तकम्'],
        answer: ['अहं', 'संस्कृतम्', 'पठामि'],
        answerText: sa(
          'अहं संस्कृतम् पठामि',
          'I read Sanskrit.',
          'ahaṃ saṃskṛtam paṭhāmi',
          'मैं संस्कृत पढ़ता हूँ / पढ़ती हूँ।',
        ),
        hindiBridgeTip:
          'Hindi मैं संस्कृत पढ़ती हूँ changes for gender. अहं संस्कृतम् पठामि works for every speaker.',
      },
      {
        id: 'u2-l1-e5',
        type: 'multiple_choice',
        prompt: 'पुस्तकम् is closest to which Hindi idea?',
        promptSanskrit: sa('पुस्तकम्', 'Book', 'pustakam', 'Hindi किताब is feminine.'),
        options: [
          { id: 'a', label: 'Book — and it is neuter in Sanskrit' },
          { id: 'b', label: 'School — and it is masculine' },
          { id: 'c', label: 'Water — and it is feminine' },
          { id: 'd', label: 'Girl — and it is feminine' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi किताब is feminine, so you say अच्छी किताब. Sanskrit पुस्तकम् is neuter and ends in -म्.',
        audioId: 'pustakam',
      },
      {
        id: 'u2-l1-e6',
        type: 'multiple_choice',
        prompt: 'Which sentence means “You read a book”?',
        options: [
          {
            id: 'a',
            label: 'त्वं पुस्तकं पठसि।',
            sanskrit: sa('त्वं पुस्तकं पठसि।', 'You read a book.', 'tvaṃ pustakaṃ paṭhasi', 'तुम किताब पढ़ते हो।'),
          },
          {
            id: 'b',
            label: 'अहं पुस्तकं पठामि।',
            sanskrit: sa('अहं पुस्तकं पठामि।', 'I read a book.', 'ahaṃ pustakaṃ paṭhāmi', 'मैं किताब पढ़ता हूँ।'),
          },
          {
            id: 'c',
            label: 'सः पुस्तकं पठति।',
            sanskrit: sa('सः पुस्तकं पठति।', 'He reads a book.', 'saḥ pustakaṃ paṭhati', 'वह किताब पढ़ता है।'),
          },
          {
            id: 'd',
            label: 'अहं जलं पिबामि।',
            sanskrit: sa('अहं जलं पिबामि।', 'I drink water.', 'ahaṃ jalaṃ pibāmi', 'मैं पानी पीता हूँ।'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'पुस्तकम् becomes पुस्तकं before प. Final म् often turns into anusvara ं before a consonant, just as Hindi speakers already write अहं.',
      },
    ],
  },
  {
    id: 'u2-l2',
    unitId: 'unit-2',
    title: 'Going and drinking',
    subtitle: 'गच्छामि, पिबामि, and everyday objects',
    vocabIds: ['gacchati', 'gacchami', 'pibati', 'pibami', 'jalam', 'vidyalayah'],
    exercises: [
      {
        id: 'u2-l2-e1',
        type: 'multiple_choice',
        prompt: 'गच्छामि means…',
        promptSanskrit: sa('गच्छामि', 'I go', 'gacchāmi', 'जाता हूँ / जाती हूँ'),
        options: [
          { id: 'a', label: 'I go' },
          { id: 'b', label: 'I drink' },
          { id: 'c', label: 'I read' },
          { id: 'd', label: 'I eat' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'The root is गम्, but the present stem is गच्छ्. Hindi जाना is the meaning bridge; the Sanskrit shape is गच्छामि.',
        audioId: 'gacchami',
      },
      {
        id: 'u2-l2-e2',
        type: 'listen_select',
        prompt: 'Listen for the drinking verb.',
        audioId: 'pibami',
        spoken: sa('पिबामि', 'I drink', 'pibāmi', 'पीता हूँ'),
        options: [
          { id: 'a', sanskrit: sa('पिबामि', 'I drink', 'pibāmi', 'I drink') },
          { id: 'b', sanskrit: sa('पिबति', 'He/she drinks', 'pibati', 'drinks') },
          { id: 'c', sanskrit: sa('गच्छामि', 'I go', 'gacchāmi', 'I go') },
          { id: 'd', sanskrit: sa('पठामि', 'I read', 'paṭhāmi', 'I read') },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'The root पा “drink” becomes पिब् in the present. Hindi पीना is the meaning; Sanskrit says पिबामि, not पामि.',
      },
      {
        id: 'u2-l2-e3',
        type: 'tile_build',
        prompt: 'Build: I drink water.',
        tiles: ['अहं', 'जलं', 'पिबामि', 'पिबति', 'गच्छामि'],
        answer: ['अहं', 'जलं', 'पिबामि'],
        answerText: sa(
          'अहं जलं पिबामि',
          'I drink water.',
          'ahaṃ jalaṃ pibāmi',
          'मैं पानी पीता हूँ / पीती हूँ।',
        ),
        hindiBridgeTip:
          'जलम् becomes जलं before प. Hindi मैं पानी पीती हूँ still marks gender; अहं जलं पिबामि does not.',
      },
      {
        id: 'u2-l2-e4',
        type: 'pair_match',
        prompt: 'Match the everyday action words.',
        pairs: [
          {
            id: 'p1',
            left: sa('गच्छति', 'Goes', 'gacchati', 'जाता है'),
            right: 'Goes',
          },
          {
            id: 'p2',
            left: sa('पिबति', 'Drinks', 'pibati', 'पीता है'),
            right: 'Drinks',
          },
          {
            id: 'p3',
            left: sa('जलम्', 'Water', 'jalam', 'जल'),
            right: 'Water',
          },
          {
            id: 'p4',
            left: sa('विद्यालयः', 'School', 'vidyālayaḥ', 'विद्यालय'),
            right: 'School',
          },
        ],
        hindiBridgeTip:
          'विद्यालयः is the naming form, like Hindi विद्यालय with visarga restored. “To school” is विद्यालयम्.',
      },
      {
        id: 'u2-l2-e5',
        type: 'multiple_choice',
        prompt: 'सा विद्यालयं गच्छति means…',
        promptSanskrit: sa(
          'सा विद्यालयं गच्छति।',
          'She goes to school.',
          'sā vidyālayaṃ gacchati',
          'वह विद्यालय जाती है।',
        ),
        options: [
          { id: 'a', label: 'She goes to school.' },
          { id: 'b', label: 'He drinks water.' },
          { id: 'c', label: 'I read a book.' },
          { id: 'd', label: 'You are a student.' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi जाती है marks feminine. Sanskrit गच्छति stays the same; सा already tells you the subject is “she.”',
      },
      {
        id: 'u2-l2-e6',
        type: 'tile_build',
        prompt: 'Build: She goes to school.',
        tiles: ['सा', 'विद्यालयं', 'गच्छति', 'सः', 'पिबति'],
        answer: ['सा', 'विद्यालयं', 'गच्छति'],
        answerText: sa(
          'सा विद्यालयं गच्छति',
          'She goes to school.',
          'sā vidyālayaṃ gacchati',
          'वह विद्यालय जाती है।',
        ),
        hindiBridgeTip:
          'विद्यालयः is the subject form. The destination takes the object ending: विद्यालयम्, written विद्यालयं before ग.',
      },
    ],
  },
  {
    id: 'u2-l3',
    unitId: 'unit-2',
    title: 'Everyday sentences',
    subtitle: 'Eating, writing, speaking, and agreement',
    vocabIds: ['khadati', 'likhati', 'vadati', 'sah', 'saa'],
    exercises: [
      {
        id: 'u2-l3-e1',
        type: 'pair_match',
        prompt: 'Match the spoken verbs.',
        pairs: [
          {
            id: 'p1',
            left: sa('खादति', 'Eats', 'khādati', 'खाता है'),
            right: 'Eats',
          },
          {
            id: 'p2',
            left: sa('लिखति', 'Writes', 'likhati', 'लिखता है'),
            right: 'Writes',
          },
          {
            id: 'p3',
            left: sa('वदति', 'Speaks', 'vadati', 'बोलता है'),
            right: 'Speaks',
          },
          {
            id: 'p4',
            left: sa('पठति', 'Reads', 'paṭhati', 'पढ़ता है'),
            right: 'Reads',
          },
        ],
        hindiBridgeTip:
          'लिखति shares the root लिख् with Hindi लिखना. Sanskrit still uses -ति for he/she, with no gender ending.',
      },
      {
        id: 'u2-l3-e2',
        type: 'listen_select',
        prompt: 'Listen and choose the sentence.',
        audioId: 'sah',
        spoken: sa(
          'सः पुस्तकं पठति',
          'He reads a book.',
          'saḥ pustakaṃ paṭhati',
          'वह किताब पढ़ता है।',
        ),
        options: [
          {
            id: 'a',
            sanskrit: sa('सः पुस्तकं पठति', 'He reads a book.', 'saḥ pustakaṃ paṭhati', 'He reads'),
          },
          {
            id: 'b',
            sanskrit: sa('सा पुस्तकं पठति', 'She reads a book.', 'sā pustakaṃ paṭhati', 'She reads'),
          },
          {
            id: 'c',
            sanskrit: sa('अहं जलं पिबामि', 'I drink water.', 'ahaṃ jalaṃ pibāmi', 'I drink'),
          },
          {
            id: 'd',
            sanskrit: sa('सा विद्यालयं गच्छति', 'She goes to school.', 'sā vidyālayaṃ gacchati', 'She goes'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'सः is “he,” with visarga. सा is “she.” The verb पठति is identical in both sentences.',
      },
      {
        id: 'u2-l3-e3',
        type: 'multiple_choice',
        prompt: 'Which Hindi habit does Sanskrit पठति avoid?',
        options: [
          { id: 'a', label: 'Changing the verb for masculine and feminine subjects' },
          { id: 'b', label: 'Using a verb at all' },
          { id: 'c', label: 'Putting the object before the verb' },
          { id: 'd', label: 'Pronouncing every vowel' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi वह पढ़ता है vs वह पढ़ती है. Sanskrit सः पठति and सा पठति keep the same verb. Watch the pronoun, not a gender ending on पठति.',
      },
      {
        id: 'u2-l3-e4',
        type: 'tile_build',
        prompt: 'Build: He reads a book.',
        tiles: ['सः', 'पुस्तकं', 'पठति', 'सा', 'पठामि'],
        answer: ['सः', 'पुस्तकं', 'पठति'],
        answerText: sa(
          'सः पुस्तकं पठति',
          'He reads a book.',
          'saḥ pustakaṃ paṭhati',
          'वह किताब पढ़ता है।',
        ),
        hindiBridgeTip:
          'पुस्तकम् is the object, so the sentence uses पुस्तकं, not a second subject form. Word order is usually subject, object, verb.',
      },
      {
        id: 'u2-l3-e5',
        type: 'multiple_choice',
        prompt: 'सा फलं खादति means…',
        promptSanskrit: sa('सा फलं खादति।', 'She eats fruit.', 'sā phalaṃ khādati', 'वह फल खाती है।'),
        options: [
          { id: 'a', label: 'She eats fruit.' },
          { id: 'b', label: 'He writes a book.' },
          { id: 'c', label: 'I speak Sanskrit.' },
          { id: 'd', label: 'You go to school.' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi खाती है is feminine. Sanskrit खादति stays put. फलम् becomes फलं before ख.',
      },
      {
        id: 'u2-l3-e6',
        type: 'multiple_choice',
        prompt: 'Choose the sentence for “I speak Sanskrit.”',
        options: [
          {
            id: 'a',
            label: 'अहं संस्कृतं वदामि।',
            sanskrit: sa('अहं संस्कृतं वदामि।', 'I speak Sanskrit.', 'ahaṃ saṃskṛtaṃ vadāmi', 'मैं संस्कृत बोलता हूँ।'),
          },
          {
            id: 'b',
            label: 'सः संस्कृतं वदति।',
            sanskrit: sa('सः संस्कृतं वदति।', 'He speaks Sanskrit.', 'saḥ saṃskṛtaṃ vadati', 'वह संस्कृत बोलता है।'),
          },
          {
            id: 'c',
            label: 'अहं जलं पिबामि।',
            sanskrit: sa('अहं जलं पिबामि।', 'I drink water.', 'ahaṃ jalaṃ pibāmi', 'मैं पानी पीता हूँ।'),
          },
          {
            id: 'd',
            label: 'सा विद्यालयं गच्छति।',
            sanskrit: sa('सा विद्यालयं गच्छति।', 'She goes to school.', 'sā vidyālayaṃ gacchati', 'वह विद्यालय जाती है।'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'वदामि is “I speak,” with the same -मि ending as पठामि and पिबामि. Once you know one -मि verb, the others feel familiar.',
      },
    ],
  },
  {
    id: 'u3-l1',
    unitId: 'unit-3',
    title: 'Three genders',
    subtitle: 'बालकः, बालिका, फलम्',
    vocabIds: ['balakah', 'balika', 'phalam', 'graham'],
    exercises: [
      {
        id: 'u3-l1-e1',
        type: 'pair_match',
        prompt: 'Match each noun with its gender clue.',
        pairs: [
          {
            id: 'p1',
            left: sa('बालकः', 'Boy', 'bālakaḥ', 'masculine'),
            right: 'Masculine, ends in -अः',
          },
          {
            id: 'p2',
            left: sa('बालिका', 'Girl', 'bālikā', 'feminine'),
            right: 'Feminine, ends in -आ',
          },
          {
            id: 'p3',
            left: sa('फलम्', 'Fruit', 'phalam', 'neuter'),
            right: 'Neuter, ends in -अम्',
          },
          {
            id: 'p4',
            left: sa('गृहम्', 'House', 'gṛham', 'neuter'),
            right: 'House, also neuter',
          },
        ],
        hindiBridgeTip:
          'Hindi gender often follows the object: लड़का / लड़की. Sanskrit endings are a clearer signal: -अः, -आ, -अम्.',
      },
      {
        id: 'u3-l1-e2',
        type: 'multiple_choice',
        prompt: 'Which noun is feminine?',
        options: [
          {
            id: 'a',
            label: 'बालिका',
            sanskrit: sa('बालिका', 'Girl', 'bālikā', 'Girl'),
          },
          {
            id: 'b',
            label: 'बालकः',
            sanskrit: sa('बालकः', 'Boy', 'bālakaḥ', 'Boy'),
          },
          {
            id: 'c',
            label: 'फलम्',
            sanskrit: sa('फलम्', 'Fruit', 'phalam', 'Fruit'),
          },
          {
            id: 'd',
            label: 'गृहम्',
            sanskrit: sa('गृहम्', 'House', 'gṛham', 'House'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'बालिका ends in long आ and has no visarga. Hindi बालिका is also feminine, so this bridge is friendly.',
        audioId: 'balika',
      },
      {
        id: 'u3-l1-e3',
        type: 'listen_select',
        prompt: 'Listen and choose the neuter noun.',
        audioId: 'phalam',
        spoken: sa('फलम्', 'Fruit', 'phalam', 'फल'),
        options: [
          { id: 'a', sanskrit: sa('फलम्', 'Fruit', 'phalam', 'Fruit') },
          { id: 'b', sanskrit: sa('बालकः', 'Boy', 'bālakaḥ', 'Boy') },
          { id: 'c', sanskrit: sa('बालिका', 'Girl', 'bālikā', 'Girl') },
          { id: 'd', sanskrit: sa('विद्यालयः', 'School', 'vidyālayaḥ', 'School') },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi फल does not show the Sanskrit neuter ending. फलम् keeps म्, the usual neuter naming ending.',
      },
      {
        id: 'u3-l1-e4',
        type: 'tile_build',
        prompt: 'Build the masculine word for “boy.”',
        tiles: ['बा', 'ल', 'कः', 'का', 'म्'],
        answer: ['बा', 'ल', 'कः'],
        answerText: sa('बालकः', 'Boy', 'bālakaḥ', 'Hindi बालक'),
        hindiBridgeTip:
          'Hindi बालक drops the last अ. Sanskrit बालकः keeps it and adds visarga: bā-la-ka-ḥ.',
        audioId: 'balakah',
      },
      {
        id: 'u3-l1-e5',
        type: 'multiple_choice',
        prompt: 'गृहम् belongs with which group?',
        promptSanskrit: sa('गृहम्', 'House', 'gṛham', 'घर'),
        options: [
          { id: 'a', label: 'Neuter nouns like फलम् and पुस्तकम्' },
          { id: 'b', label: 'Masculine nouns like बालकः' },
          { id: 'c', label: 'Feminine nouns like बालिका' },
          { id: 'd', label: 'Verbs like गच्छति' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi घर is masculine, but Sanskrit गृहम् is neuter. Trust the Sanskrit ending, not the Hindi gender.',
        audioId: 'graham',
      },
      {
        id: 'u3-l1-e6',
        type: 'multiple_choice',
        prompt: 'बालकः बालिका च means…',
        promptSanskrit: sa(
          'बालकः बालिका च',
          'The boy and the girl',
          'bālakaḥ bālikā ca',
          'लड़का और लड़की',
        ),
        options: [
          { id: 'a', label: 'The boy and the girl' },
          { id: 'b', label: 'The girl reads' },
          { id: 'c', label: 'A fruit and a house' },
          { id: 'd', label: 'I am a boy' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'च means “and,” like Hindi और, but it usually comes after the second noun: बालकः बालिका च.',
      },
    ],
  },
  {
    id: 'u3-l2',
    unitId: 'unit-3',
    title: 'Subject and object',
    subtitle: 'प्रथमा and द्वितीया endings',
    vocabIds: ['balakam', 'balikam', 'pashyati', 'phalam', 'pustakam'],
    exercises: [
      {
        id: 'u3-l2-e1',
        type: 'multiple_choice',
        prompt: 'प्रथमा विभक्ति is the case used for…',
        options: [
          { id: 'a', label: 'The subject, the naming form' },
          { id: 'b', label: 'Only the object of a verb' },
          { id: 'c', label: 'Only greetings' },
          { id: 'd', label: 'Only verb endings' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi often uses ने or को to mark roles. Sanskrit changes the noun ending itself: बालकः is the subject form.',
      },
      {
        id: 'u3-l2-e2',
        type: 'pair_match',
        prompt: 'Match subject forms with object forms.',
        pairs: [
          {
            id: 'p1',
            left: sa('बालकः', 'Boy (subject)', 'bālakaḥ', 'कर्ता'),
            right: 'बालकम्',
          },
          {
            id: 'p2',
            left: sa('बालिका', 'Girl (subject)', 'bālikā', 'कर्ता'),
            right: 'बालिकाम्',
          },
          {
            id: 'p3',
            left: sa('फलम्', 'Fruit (subject)', 'phalam', 'कर्ता'),
            right: 'फलम्',
          },
          {
            id: 'p4',
            left: sa('पुस्तकम्', 'Book (subject)', 'pustakam', 'कर्ता'),
            right: 'पुस्तकम्',
          },
        ],
        hindiBridgeTip:
          'Masculine -अः becomes -अम् in the object case. Feminine -आ becomes -आम्. Neuter naming and object forms often stay the same.',
      },
      {
        id: 'u3-l2-e3',
        type: 'listen_select',
        prompt: 'Listen and choose the object form of “girl.”',
        audioId: 'balikam',
        spoken: sa('बालिकाम्', 'Girl (object)', 'bālikām', 'बालिका को'),
        options: [
          { id: 'a', sanskrit: sa('बालिकाम्', 'Girl (object)', 'bālikām', 'object') },
          { id: 'b', sanskrit: sa('बालिका', 'Girl (subject)', 'bālikā', 'subject') },
          { id: 'c', sanskrit: sa('बालकम्', 'Boy (object)', 'bālakam', 'object') },
          { id: 'd', sanskrit: sa('बालकः', 'Boy (subject)', 'bālakaḥ', 'subject') },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'Hindi would say बालिका को. Sanskrit lengthens the job of को into the ending: बालिकाम्.',
      },
      {
        id: 'u3-l2-e4',
        type: 'tile_build',
        prompt: 'Build: The boy eats fruit.',
        tiles: ['बालकः', 'फलं', 'खादति', 'बालकम्', 'बालिका'],
        answer: ['बालकः', 'फलं', 'खादति'],
        answerText: sa(
          'बालकः फलं खादति',
          'The boy eats fruit.',
          'bālakaḥ phalaṃ khādati',
          'लड़का फल खाता है।',
        ),
        hindiBridgeTip:
          'बालकः is the subject, so it keeps visarga. फलम् is the object; before ख it is written फलं. Neuter object form still looks like फलम् in isolation.',
      },
      {
        id: 'u3-l2-e5',
        type: 'multiple_choice',
        prompt: 'बालिका बालकं पश्यति means…',
        promptSanskrit: sa(
          'बालिका बालकं पश्यति।',
          'The girl sees the boy.',
          'bālikā bālakaṃ paśyati',
          'लड़की लड़के को देखती है।',
        ),
        options: [
          { id: 'a', label: 'The girl sees the boy.' },
          { id: 'b', label: 'The boy sees the girl.' },
          { id: 'c', label: 'The girl eats fruit.' },
          { id: 'd', label: 'The boy goes to school.' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'बालिका is the subject. बालकम् is the object, written बालकं before प. Hindi needs को; Sanskrit changes बालकः to बालकम्.',
      },
      {
        id: 'u3-l2-e6',
        type: 'multiple_choice',
        prompt: 'Why does फलम् look the same as subject and object?',
        options: [
          { id: 'a', label: 'Neuter nouns often share those two forms' },
          { id: 'b', label: 'Sanskrit has no object case' },
          { id: 'c', label: 'फलम् is a verb' },
          { id: 'd', label: 'Visarga was forgotten' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'For neuter अ-stems, प्रथमा and द्वितीया singular are both -अम्. Context and word order tell you who is acting.',
        audioId: 'phalam',
      },
    ],
  },
  {
    id: 'u3-l3',
    unitId: 'unit-3',
    title: 'Sandhi and a short reading',
    subtitle: 'नमस्ते, रामोऽस्ति, and three simple sentences',
    vocabIds: ['namaste', 'ramosti', 'cha', 'balakah', 'balika', 'phalam'],
    exercises: [
      {
        id: 'u3-l3-e1',
        type: 'multiple_choice',
        prompt: 'नमस्ते is formed from…',
        options: [
          { id: 'a', label: 'नमः + ते' },
          { id: 'b', label: 'नम + अस्ते' },
          { id: 'c', label: 'नाम + ते' },
          { id: 'd', label: 'न + मस्ते' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'This is sandhi: sounds change at the join. Visarga of नमः becomes स् before त, giving नमस्ते, the greeting you already know.',
        audioId: 'namaste',
      },
      {
        id: 'u3-l3-e2',
        type: 'listen_select',
        prompt: 'Listen to the sandhi form.',
        audioId: 'ramosti',
        spoken: sa("रामोऽस्ति", 'Rama is', "rāmo'sti", 'राम है'),
        options: [
          {
            id: 'a',
            sanskrit: sa('रामोऽस्ति', 'Rama is', "rāmo'sti", 'Rama is'),
          },
          {
            id: 'b',
            sanskrit: sa('रामः अस्ति', 'Rama is, unjoined', 'rāmaḥ asti', 'unjoined'),
          },
          {
            id: 'c',
            sanskrit: sa('रामः', 'Rama', 'rāmaḥ', 'Rama'),
          },
          {
            id: 'd',
            sanskrit: sa('अस्ति', 'Is', 'asti', 'is'),
          },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'रामः + अस्ति → रामोऽस्ति. After अ, visarga plus a following अ becomes ओ, and ऽ shows that the next अ was absorbed.',
      },
      {
        id: 'u3-l3-e3',
        type: 'tile_build',
        prompt: 'Build the joined form of रामः + अस्ति.',
        tiles: ['रा', 'मो', 'ऽ', 'स्ति', 'मः', 'अ'],
        answer: ['रा', 'मो', 'ऽ', 'स्ति'],
        answerText: sa('रामोऽस्ति', 'Rama is', "rāmo'sti", 'राम है'),
        hindiBridgeTip:
          'Do not write रामःअस्ति in continuous classical style. The sandhi form रामोऽस्ति is the smooth reading.',
        audioId: 'ramosti',
      },
      {
        id: 'u3-l3-e4',
        type: 'multiple_choice',
        prompt: 'Read the passage. Who reads the book?',
        passage: [
          sa('बालकः पुस्तकं पठति।', 'The boy reads a book.', 'bālakaḥ pustakaṃ paṭhati', 'लड़का किताब पढ़ता है।'),
          sa('बालिका फलं खादति।', 'The girl eats fruit.', 'bālikā phalaṃ khādati', 'लड़की फल खाती है।'),
          sa('अहं जलं पिबामि।', 'I drink water.', 'ahaṃ jalaṃ pibāmi', 'मैं पानी पीता हूँ।'),
        ],
        options: [
          { id: 'a', label: 'बालकः' },
          { id: 'b', label: 'बालिका' },
          { id: 'c', label: 'अहम्' },
          { id: 'd', label: 'फलम्' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'पठति means “reads.” The subject beside it is बालकः. बालिका is in the next sentence, eating fruit.',
      },
      {
        id: 'u3-l3-e5',
        type: 'multiple_choice',
        prompt: 'In the same passage, what does the girl eat?',
        passage: [
          sa('बालकः पुस्तकं पठति।', 'The boy reads a book.', 'bālakaḥ pustakaṃ paṭhati', 'लड़का किताब पढ़ता है।'),
          sa('बालिका फलं खादति।', 'The girl eats fruit.', 'bālikā phalaṃ khādati', 'लड़की फल खाती है।'),
          sa('अहं जलं पिबामि।', 'I drink water.', 'ahaṃ jalaṃ pibāmi', 'मैं पानी पीता हूँ।'),
        ],
        options: [
          { id: 'a', label: 'फलम्' },
          { id: 'b', label: 'पुस्तकम्' },
          { id: 'c', label: 'जलम्' },
          { id: 'd', label: 'गृहम्' },
        ],
        correctOptionId: 'a',
        hindiBridgeTip:
          'खादति means “eats.” The object is फलं, the joined spelling of फलम् before ख.',
      },
      {
        id: 'u3-l3-e6',
        type: 'pair_match',
        prompt: 'Match the reading lines with their meanings.',
        pairs: [
          {
            id: 'p1',
            left: sa('बालकः पुस्तकं पठति', 'The boy reads a book.', 'bālakaḥ pustakaṃ paṭhati', 'boy reads'),
            right: 'The boy reads a book.',
          },
          {
            id: 'p2',
            left: sa('बालिका फलं खादति', 'The girl eats fruit.', 'bālikā phalaṃ khādati', 'girl eats'),
            right: 'The girl eats fruit.',
          },
          {
            id: 'p3',
            left: sa('अहं जलं पिबामि', 'I drink water.', 'ahaṃ jalaṃ pibāmi', 'I drink'),
            right: 'I drink water.',
          },
          {
            id: 'p4',
            left: sa('रामोऽस्ति', 'Rama is', "rāmo'sti", 'sandhi'),
            right: 'Rama is.',
          },
        ],
        hindiBridgeTip:
          'You can now read a tiny paragraph: subject, object, verb. Keep every Sanskrit vowel, and watch endings instead of Hindi gender on the verb.',
      },
    ],
  },
]

export const LESSON_BY_ID = new Map(LESSONS.map((lesson) => [lesson.id, lesson]))
export const UNIT_BY_ID = new Map(UNITS.map((unit) => [unit.id, unit]))
export const ORDERED_LESSON_IDS = UNITS.flatMap((unit) => unit.lessonIds)
