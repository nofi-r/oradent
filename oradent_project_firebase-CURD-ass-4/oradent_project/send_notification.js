
const { initializeApp, cert } = require('firebase-admin/app');
const { getMessaging } = require('firebase-admin/messaging');

const serviceAccount = require('./serviceAccountKey.json');

initializeApp({
  credential: cert(serviceAccount),
});

const registrationToken = 'cLDp9PzGCb9xwAjv9jFpm5:APA91bG_to354hfzWvSk0W3yvttOLYyVEm8SeP3GUx1QeUOikjruPErBQLt_Czgekgi6h0TG74OLXfQmk4R5Psag16OycOzJH4J3MzpsWXTxjhPMJ1c0pQE';

const message = {
  notification: {
    title: 'Oradent Test',
    body: 'Your dental appointment notification is working!',
  },
  token: registrationToken,
};

getMessaging().send(message)
  .then((response) => {
    console.log('Notification sent successfully:', response);
  })
  .catch((error) => {
    console.error('Notification sending failed:', error);
  });
