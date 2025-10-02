import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
} from "@ionic/react";

const About: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>About</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding about-content">
        <h1>About This App</h1>
        <p>
          MovieApp was built with <strong>Ionic React</strong> and{" "}
          <strong>TheMovieDB API</strong>.
        </p>
        <p>
          Browse popular movies, click posters for more details, and enjoy a
          simple responsive design.
        </p>
      </IonContent>
    </IonPage>
  );
};

export default About;
