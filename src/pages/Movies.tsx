import React from "react";
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from "@ionic/react";
import MovieList from "../components/MovieList";

const Movies: React.FC = () => (
  <IonPage>
    <IonHeader>
      <IonToolbar>
        <IonTitle>Movies</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent>
      <MovieList />
    </IonContent>
  </IonPage>
);

export default Movies;
