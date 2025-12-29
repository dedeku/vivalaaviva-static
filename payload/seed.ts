import payload from 'payload'
import dotenv from 'dotenv'
import config from './payload.config'

dotenv.config()

const seed = async () => {
  await payload.init({
    config,
    secret: process.env.PAYLOAD_SECRET || 'your-secret-key-change-this',
    local: true,
  })

  console.log('Seeding database...')

  // Create admin user if doesn't exist
  const users = await payload.find({
    collection: 'users',
    limit: 1,
  })

  if (users.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@vivalaaviva.hu',
        password: 'changeme123',
        name: 'Admin',
      },
    })
    console.log('✓ Admin user created')
  }

  // Seed FAQ Items
  const faqData = [
    {
      question: 'Miért jó nekem az Aviva-módszer?',
      answer: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Az Aviva-módszer természetes és mellékhatásmentes módon segíthet helyreállítani a test harmóniáját, javítva a belső elválasztású mirigyek működését és az idegrendszer folyamatait.',
                },
              ],
            },
          ],
        },
      },
      order: 1,
    },
    {
      question: 'Milyen gyakran kell Aviva-tornát végeznem?',
      answer: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Az optimális eredmény elérése érdekében javasoljuk, hogy az Aviva-gyakorlatsort hetente legalább kétszer végezd el.',
                },
              ],
            },
          ],
        },
      },
      order: 2,
    },
    {
      question: 'Elvégezhetem otthon a gyakorlatokat?',
      answer: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Az Aviva-módszer gyakorlatainak pontos elsajátítása miatt, érdemes az alaptanfolyamon személyesen részt venned, ezt követően, ha szeretnél már nyugodtan tornázhatsz otthon egyedül is, de csatlakozhatsz az online gyakorló órákhoz is.',
                },
              ],
            },
          ],
        },
      },
      order: 3,
    },
    {
      question: 'Mikor láthatók az első eredmények?',
      answer: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Az eredmények egyénileg változóak, azonban általában több hét rendszeres gyakorlás után tapasztalhatók az első pozitív változások.',
                },
              ],
            },
          ],
        },
      },
      order: 4,
    },
  ]

  for (const faq of faqData) {
    await payload.create({
      collection: 'faq-items',
      data: faq,
    })
  }
  console.log('✓ FAQ items seeded')

  // Seed Testimonials
  const testimonialData = [
    {
      name: 'Sarkadi Edit',
      title: 'Aviva Módszer oktató és kiképző',
      text: 'Ritával együtt dolgozni és Avivát tanítani minden oktató álma: érdeklődő, motivált, empatikus és nagyon gyorsan tanul. Amikor az oktatóképzés során betanító tanfolyamon hospitált nálam, már kész oktató volt, teljes biztonsággal odaadhattam neki a csoportot, mert tudtam hogy minden tudásával segíti a csoporttagokat.',
      order: 1,
    },
    {
      name: 'Schubert Andrea',
      title: 'Tanfolyami résztvevő',
      text: 'A Rita által vezetett Aviva tanfolyam jó hangulatban zajlott, Rita lelkesedése vitte magával az egész csoportot. Nekem nagyon tetszik, ahogy az oktatáshoz áll, érthetően magyaráz, egyszerűen és jó hasonlatokkal és figyel minden egyes résztvevőre egyénileg is. Jó kezekben éreztem magam a tanulás és gyakorlás közben.',
      order: 2,
    },
    {
      name: 'Fehér Zsuzsanna',
      title: 'Tanfolyami résztvevő',
      text: 'Nagyon pozitív volt az egész tanfolyam, egy nagyon közvetlen, barátságos, segítőkész embernek ismertelek meg. Tényleg kicsit kemény volt ez a 4 óra, másnap volt is izomlázam, mégis felszabadultan, jó kedvvel indultam haza utána. Másnap is éreztem a torna hatását, itt-ott jelezte időnként a petefészkem, hogy át lett mozgatva.',
      order: 3,
    },
  ]

  for (const testimonial of testimonialData) {
    await payload.create({
      collection: 'testimonials',
      data: testimonial,
    })
  }
  console.log('✓ Testimonials seeded')

  // Seed Courses
  const courseData = [
    {
      title: 'Alaptanfolyam',
      slug: 'alaptanfolyam',
      courseType: 'alaptanfolyam',
      shortDescription: 'Ismerd meg az Aviva-módszer alapjait egy intenzív, 4 órás tanfolyamon.',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Az alaptanfolyam során elsajátítod az Aviva-módszer teljes gyakorlatsorát. Megtanulod a helyes technikát, megérted a módszer működését, és azonnal elkezdheted alkalmazni az otthonodban.',
                },
              ],
            },
          ],
        },
      },
      price: 25000,
      duration: '4 óra',
      schedule: 'Hétvégén, 10:00-14:00',
      features: [
        { feature: 'Teljes Aviva gyakorlatsor megtanulása' },
        { feature: 'Személyre szabott útmutatás' },
        { feature: 'Kérdések és válaszok' },
        { feature: 'Gyakorlati tippek az otthoni gyakorláshoz' },
        { feature: 'Támogató közösség' },
      ],
    },
    {
      title: 'Gyakorló óra',
      slug: 'gyakorlo',
      courseType: 'gyakorlo',
      shortDescription: 'Heti rendszeres gyakorló órák az alaptanfolyam elvégzése után.',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'A gyakorló órák során közösségben tornázunk, finomítjuk a technikát és támogatjuk egymást az úton.',
                },
              ],
            },
          ],
        },
      },
      price: 3500,
      duration: '1.5 óra',
      schedule: 'Hétfő és szerda, 18:00-19:30',
      features: [
        { feature: 'Heti rendszeres alkalmak' },
        { feature: 'Közösségi gyakorlás' },
        { feature: 'Folyamatos támogatás' },
        { feature: 'Technika finomítás' },
      ],
    },
    {
      title: 'Gátizomtorna',
      slug: 'gatizom',
      courseType: 'gatizom',
      shortDescription: 'Speciális gyakorlatok a medencealapi izmok erősítésére.',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'A gátizomtorna során célzottan erősítjük a medencealapi izmokat, amely segít az inkontinencia megelőzésében és a szülés utáni regenerációban.',
                },
              ],
            },
          ],
        },
      },
      price: 20000,
      duration: '3 óra',
      features: [
        { feature: 'Medencealapi izmok erősítése' },
        { feature: 'Inkontinencia megelőzése' },
        { feature: 'Szülés utáni regeneráció' },
        { feature: 'Kontroll visszanyerése' },
      ],
    },
    {
      title: 'Ovulációs torna',
      slug: 'ovulacios',
      courseType: 'ovulacios',
      shortDescription: 'Célzott gyakorlatok a termékenység természetes támogatására.',
      description: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Az ovulációs torna speciális gyakorlatai serkentik a peteérést és támogatják a termékenységet természetes módon.',
                },
              ],
            },
          ],
        },
      },
      price: 18000,
      duration: '2.5 óra',
      features: [
        { feature: 'Termékenység fokozása' },
        { feature: 'Ovuláció serkentése' },
        { feature: 'Hormonális egyensúly támogatása' },
        { feature: 'Természetes módszer' },
      ],
    },
  ]

  for (const course of courseData) {
    await payload.create({
      collection: 'courses',
      data: course,
    })
  }
  console.log('✓ Courses seeded')

  // Seed Site Settings
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Viva La Aviva',
      contactEmail: 'hello@vivalaaviva.hu',
      address: 'Budapest, XI. kerület',
      socialLinks: [
        { platform: 'facebook', url: 'https://facebook.com/vivalaaviva' },
        { platform: 'instagram', url: 'https://instagram.com/vivalaaviva' },
      ],
    },
  })
  console.log('✓ Site settings updated')

  console.log('✅ Database seeded successfully!')
  process.exit(0)
}

seed()

