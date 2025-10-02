import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from "@ionic/react";

import "./Home.css";  // <-- lisätään css käyttöön

const Home: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Home</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent className="ion-padding home-container">
      <h2 className="home-title">Welcome to MovieApp</h2>
      <p className="home-text">This is the home page. Use the menu to navigate!</p>
    </IonContent>
  </IonPage>
);

export default Home;
