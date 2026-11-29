// ==========================================
// Dizozet Firebase Firestore Cloud Service
// ==========================================

export const firebaseConfig = {
  apiKey: "AIzaSyB91A1WjgNidRCCU3zaj2qkuCR6k_vuIwE",
  authDomain: "dizozet-store.firebaseapp.com",
  projectId: "dizozet-store",
  storageBucket: "dizozet-store.firebasestorage.app",
  messagingSenderId: "384307783808",
  appId: "1:384307783808:web:6efe5b075127341596de65"
};

let dbInstance = null;

export function getFirestoreDB() {
  if (dbInstance) return dbInstance;
  try {
    if (typeof window !== 'undefined' && window.firebase) {
      if (!window.firebase.apps || !window.firebase.apps.length) {
        window.firebase.initializeApp(firebaseConfig);
      }
      dbInstance = window.firebase.firestore();
      console.log('✅ Firebase Firestore connected for Dizozet Cloud.');
      return dbInstance;
    }
  } catch (err) {
    console.warn('Firebase init warning:', err.message);
  }
  return null;
}

// ------------------------------------------
// ORDERS SYNC
// ------------------------------------------
export async function syncOrderToFirestore(order) {
  if (!order || !order.orderId) return;
  const payload = {
    ...order,
    timestamp: Date.now(),
    syncedAt: new Date().toISOString()
  };

  const db = getFirestoreDB();
  if (db) {
    try {
      await db.collection('orders').doc(order.orderId).set(payload, { merge: true });
      console.log(`✅ Order ${order.orderId} synced to Firebase Firestore.`);
      return;
    } catch (e) {
      console.warn('Firestore sync order error, using REST fallback:', e.message);
    }
  }

  // REST API Fallback (Guaranteed to work on all devices without Firebase SDK)
  try {
    const fields = {};
    for (const [k, v] of Object.entries(payload)) {
      if (typeof v === 'string') fields[k] = { stringValue: v };
      else if (typeof v === 'number') fields[k] = { integerValue: String(v) };
      else if (typeof v === 'boolean') fields[k] = { booleanValue: v };
    }
    if (payload.customer && typeof payload.customer === 'object') {
      const custFields = {};
      for (const [ck, cv] of Object.entries(payload.customer)) {
        custFields[ck] = { stringValue: String(cv || '') };
      }
      fields.customer = { mapValue: { fields: custFields } };
    }
    if (Array.isArray(payload.items)) {
      fields.items = {
        arrayValue: {
          values: payload.items.map(it => {
            const itFields = {};
            for (const [ik, iv] of Object.entries(it)) {
              if (typeof iv === 'string') itFields[ik] = { stringValue: iv };
              else if (typeof iv === 'number') itFields[ik] = { integerValue: String(iv) };
            }
            return { mapValue: { fields: itFields } };
          })
        }
      };
    }
    await fetch(`https://firestore.googleapis.com/v1/projects/dizozet-store/databases/(default)/documents/orders/${encodeURIComponent(order.orderId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields })
    });
    console.log(`✅ Order ${order.orderId} synced via REST API fallback.`);
  } catch (err) {
    console.warn('REST fallback sync order error:', err.message);
  }
}

export async function fetchOrdersFromFirestore() {
  const db = getFirestoreDB();
  if (!db) return null;
  try {
    const snapshot = await db.collection('orders').orderBy('timestamp', 'desc').limit(100).get();
    if (!snapshot.empty) {
      const list = [];
      snapshot.forEach(doc => {
        list.push({ id: doc.id, ...doc.data() });
      });
      return list;
    }
  } catch (e) {
    console.warn('Firestore fetch orders error:', e.message);
  }
  return null;
}

export async function updateOrderStatusInFirestore(orderId, status) {
  const db = getFirestoreDB();
  if (!db || !orderId) return;
  try {
    await db.collection('orders').doc(orderId).update({ orderStatus: status });
  } catch (e) {
    console.warn('Firestore update order status error:', e.message);
  }
}

export async function deleteOrderFromFirestore(orderId) {
  const db = getFirestoreDB();
  if (!db || !orderId) return;
  try {
    await db.collection('orders').doc(orderId).delete();
  } catch (e) {
    console.warn('Firestore delete order error:', e.message);
  }
}

// ------------------------------------------
// PRODUCTS & BUNDLES SYNC
// ------------------------------------------
export async function syncProductToFirestore(categoryType, product) {
  const db = getFirestoreDB();
  if (!db || !product || !product.id) return;
  try {
    await db.collection('products').doc(product.id).set({
      ...product,
      categoryType,
      updatedAt: new Date().toISOString()
    }, { merge: true });
    console.log(`✅ Product ${product.id} synced to Firestore Cloud.`);
  } catch (e) {
    console.warn('Firestore product save error:', e.message);
  }
}

export async function fetchProductsFromFirestore() {
  const db = getFirestoreDB();
  if (!db) return null;
  try {
    const snapshot = await db.collection('products').get();
    if (!snapshot.empty) {
      const list = [];
      snapshot.forEach(doc => {
        list.push({ id: doc.id, ...doc.data() });
      });
      return list;
    }
  } catch (e) {
    console.warn('Firestore fetch products error:', e.message);
  }
  return null;
}

export async function deleteProductFromFirestore(productId) {
  const db = getFirestoreDB();
  if (!db || !productId) return;
  try {
    await db.collection('products').doc(productId).delete();
  } catch (e) {
    console.warn('Firestore delete product error:', e.message);
  }
}

// ------------------------------------------
// SETTINGS SYNC
// ------------------------------------------
export async function syncSettingsToFirestore(settings) {
  if (!settings) return;
  const toSave = { ...settings, updatedAt: new Date().toISOString() };
  // CRITICAL: Protect telegram credentials - never overwrite non-empty credentials with empty strings
  if (!toSave.telegramBotToken || typeof toSave.telegramBotToken !== 'string' || !toSave.telegramBotToken.trim()) {
    delete toSave.telegramBotToken;
  }
  if (!toSave.telegramChatId || !String(toSave.telegramChatId).trim()) {
    delete toSave.telegramChatId;
  }
  // Protect admin password - never overwrite existing password with empty string
  if (!toSave.adminPass || typeof toSave.adminPass !== 'string' || !toSave.adminPass.trim()) {
    delete toSave.adminPass;
  }

  const db = getFirestoreDB();
  if (db) {
    try {
      await db.collection('settings').doc('store_config').set(toSave, { merge: true });
      console.log('✅ Store settings synced to Firebase Firestore.');
      return;
    } catch (e) {
      console.warn('Firestore settings sync warning, trying REST fallback:', e.message);
    }
  }

  // REST API Fallback
  try {
    const fields = {};
    for (const [k, v] of Object.entries(toSave)) {
      if (typeof v === 'string') fields[k] = { stringValue: v };
      else if (typeof v === 'number') fields[k] = { integerValue: String(v) };
      else if (typeof v === 'boolean') fields[k] = { booleanValue: v };
    }
    const updateMask = Object.keys(fields).map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
    await fetch(`https://firestore.googleapis.com/v1/projects/dizozet-store/databases/(default)/documents/settings/store_config?${updateMask}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields })
    });
    console.log('✅ Store settings synced via REST API.');
  } catch (err) {
    console.warn('REST fallback sync settings error:', err.message);
  }
}

export async function fetchSettingsFromFirestore() {
  const db = getFirestoreDB();
  if (db) {
    try {
      const doc = await db.collection('settings').doc('store_config').get();
      if (doc.exists) {
        return doc.data();
      }
    } catch (e) {
      console.warn('Firestore fetch settings warning, trying REST fallback:', e.message);
    }
  }

  // REST API Fallback (Guaranteed to work in any browser without requiring Firebase SDK loaded)
  try {
    const res = await fetch('https://firestore.googleapis.com/v1/projects/dizozet-store/databases/(default)/documents/settings/store_config');
    if (res.ok) {
      const data = await res.json();
      const fields = data.fields || {};
      const result = {};
      for (const key of Object.keys(fields)) {
        const val = fields[key];
        if (val.stringValue !== undefined) result[key] = val.stringValue;
        else if (val.integerValue !== undefined) result[key] = Number(val.integerValue);
        else if (val.booleanValue !== undefined) result[key] = val.booleanValue;
      }
      return result;
    }
  } catch (err) {
    console.warn('REST fallback fetch settings error:', err.message);
  }

  return null;
}

// ------------------------------------------
// COUPONS SYNC
// ------------------------------------------
export async function syncCouponToFirestore(coupon) {
  const db = getFirestoreDB();
  if (!db || !coupon || !coupon.code) return;
  try {
    await db.collection('coupons').doc(coupon.code.toUpperCase()).set(coupon, { merge: true });
  } catch (e) {
    console.warn('Firestore coupon sync error:', e.message);
  }
}

export async function deleteCouponFromFirestore(code) {
  const db = getFirestoreDB();
  if (!db || !code) return;
  try {
    await db.collection('coupons').doc(code.toUpperCase()).delete();
  } catch (e) {
    console.warn('Firestore delete coupon error:', e.message);
  }
}

// ------------------------------------------
// REVIEWS SYNC
// ------------------------------------------
export async function syncReviewToFirestore(review) {
  const db = getFirestoreDB();
  if (!db || !review || !review.id) return;
  try {
    await db.collection('reviews').doc(String(review.id)).set(review, { merge: true });
    console.log('✅ Review synced to Firestore:', review.id);
  } catch (e) {
    console.warn('Firestore review sync error:', e.message);
  }
}

export async function deleteReviewFromFirestore(id) {
  const db = getFirestoreDB();
  if (!db || !id) return;
  try {
    await db.collection('reviews').doc(String(id)).delete();
    console.log('✅ Review deleted from Firestore:', id);
  } catch (e) {
    console.warn('Firestore delete review error:', e.message);
  }
}

export async function fetchReviewsFromFirestore() {
  const db = getFirestoreDB();
  if (db) {
    try {
      const snap = await db.collection('reviews').get();
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn('Firestore fetch reviews error:', e.message);
    }
  }
  return null;
}

// ------------------------------------------
// LIVE DEMO PREVIEW VIDEOS SYNC
// ------------------------------------------
export async function syncPreviewVideoToFirestore(video) {
  const db = getFirestoreDB();
  if (!db || !video || !video.id) return;
  try {
    await db.collection('preview_videos').doc(String(video.id)).set(video, { merge: true });
    console.log('✅ Preview video synced to Firestore:', video.id);
  } catch (e) {
    console.warn('Firestore preview video sync error:', e.message);
  }
}

export async function deletePreviewVideoFromFirestore(id) {
  const db = getFirestoreDB();
  if (!db || !id) return;
  try {
    await db.collection('preview_videos').doc(String(id)).delete();
    console.log('✅ Preview video deleted from Firestore:', id);
  } catch (e) {
    console.warn('Firestore delete preview video error:', e.message);
  }
}

export async function fetchPreviewVideosFromFirestore() {
  const db = getFirestoreDB();
  if (db) {
    try {
      const snap = await db.collection('preview_videos').get();
      if (!snap.empty) {
        return snap.docs.map(d => ({ id: d.id, ...d.data() }));
      }
    } catch (e) {
      console.warn('Firestore fetch preview videos error:', e.message);
    }
  }
  return null;
}
