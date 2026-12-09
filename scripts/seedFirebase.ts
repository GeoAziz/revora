import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import {
  REV_CONFIG,
  REV_CURRENCIES,
  REV_PRODUCTS,
  REV_REVIEWS,
} from '../src/data/revoraData';

const serviceAccountPath = resolve(process.cwd(), 'serviceAccountKey.json');
const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf-8'));

initializeApp({
  credential: cert(serviceAccount),
});

const auth = getAuth();
const db = getFirestore();

const DEMO_USERS = [
  {
    name: 'Alex Mercer',
    email: 'alex.mercer@revora.demo',
    password: 'RevoraDemo!2026',
    preferredCurrency: 'CAD',
    orders: [
      {
        id: 'REV-1001',
        status: 'shipped',
        currency: 'CAD',
        subtotal: 114.99,
        discount: 0,
        total: 114.99,
        items: [
          {
            handle: 'muscle-coupe',
            variantId: 'muscle-coupe-matte-black',
            title: 'Revora Muscle Coupe',
            finish: 'Matte Black',
            quantity: 1,
            unitPriceCad: 114.99,
          },
        ],
        shippingAddress: {
          name: 'Alex Mercer',
          line1: '420 King St W',
          city: 'Toronto',
          postalCode: 'M5V 1L7',
          country: 'CA',
        },
      },
      {
        id: 'REV-1002',
        status: 'paid',
        currency: 'CAD',
        subtotal: 229.98,
        discount: 34.48,
        total: 195.5,
        items: [
          {
            handle: 'jdm-widebody',
            variantId: 'jdm-widebody-midnight-purple',
            title: 'Revora JDM Widebody',
            finish: 'Midnight Purple',
            quantity: 1,
            unitPriceCad: 114.99,
          },
          {
            handle: 'drift-coupe',
            variantId: 'drift-coupe-pearl-white',
            title: 'Revora Drift Coupe',
            finish: 'Pearl White',
            quantity: 1,
            unitPriceCad: 114.99,
          },
        ],
        shippingAddress: {
          name: 'Alex Mercer',
          line1: '420 King St W',
          city: 'Toronto',
          postalCode: 'M5V 1L7',
          country: 'CA',
        },
      },
    ],
  },
  {
    name: 'Maya Lin',
    email: 'maya.lin@revora.demo',
    password: 'RevoraDemo!2026',
    preferredCurrency: 'USD',
    orders: [
      {
        id: 'REV-1003',
        status: 'paid',
        currency: 'USD',
        subtotal: 163.98,
        discount: 24.59,
        total: 139.39,
        items: [
          {
            handle: 'v12-supercar',
            variantId: 'v12-supercar-liquid-chrome',
            title: 'Revora V12 Supercar',
            finish: 'Liquid Chrome',
            quantity: 1,
            unitPriceCad: 114.99,
          },
          {
            handle: 'track-hypercar',
            variantId: 'track-hypercar-carbon-red',
            title: 'Revora Track Hypercar',
            finish: 'Carbon Red',
            quantity: 1,
            unitPriceCad: 114.99,
          },
        ],
        shippingAddress: {
          name: 'Maya Lin',
          line1: '742 Evergreen Ave',
          city: 'Seattle',
          postalCode: '98101',
          country: 'US',
        },
      },
    ],
  },
  {
    name: 'Liam Vance',
    email: 'liam.vance@revora.demo',
    password: 'RevoraDemo!2026',
    preferredCurrency: 'GBP',
    orders: [],
  },
];

async function seed() {
  console.log('Seeding config/store...');
  await db.doc('config/store').set({
    ...REV_CONFIG,
    currencies: REV_CURRENCIES,
    updatedAt: FieldValue.serverTimestamp(),
  });

  console.log(`Seeding ${REV_PRODUCTS.length} products...`);
  for (const product of REV_PRODUCTS) {
    await db.doc(`products/${product.handle}`).set({
      ...product,
      updatedAt: FieldValue.serverTimestamp(),
    });
  }

  console.log(`Seeding ${REV_REVIEWS.length} reviews...`);
  for (const review of REV_REVIEWS) {
    await db.doc(`reviews/${review.id}`).set({
      ...review,
      createdAt: FieldValue.serverTimestamp(),
    });
  }

  console.log(`Seeding ${DEMO_USERS.length} demo users and their orders...`);
  for (const u of DEMO_USERS) {
    let userRecord;
    try {
      userRecord = await auth.getUserByEmail(u.email);
      await auth.updateUser(userRecord.uid, {
        displayName: u.name,
        password: u.password,
      });
    } catch {
      userRecord = await auth.createUser({
        email: u.email,
        password: u.password,
        displayName: u.name,
      });
    }

    await db.doc(`users/${userRecord.uid}`).set({
      uid: userRecord.uid,
      email: u.email,
      displayName: u.name,
      preferredCurrency: u.preferredCurrency,
      cart: [],
      updatedAt: FieldValue.serverTimestamp(),
    });

    for (const order of u.orders) {
      await db.doc(`orders/${order.id}`).set({
        ...order,
        userId: userRecord.uid,
        email: u.email,
        createdAt: FieldValue.serverTimestamp(),
      });
    }
    console.log(`  ✓ ${u.email} (${u.orders.length} orders)`);
  }

  console.log('Seed complete!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
