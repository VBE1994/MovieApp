import React from "react";
import {
  IonContent,
  IonItem,
  IonList,
  IonMenu,
  IonHeader,
  IonTitle,
  IonToolbar
} from "@ionic/react";
import "./Menu.css";import { Link } from "react-router-dom";

const Menu: React.FC = () => (
  <IonMenu contentId="main" type="overlay">
    <IonHeader>
      <IonToolbar>
        <IonTitle>Menu</IonTitle>
      </IonToolbar>
    </IonHeader>
    <IonContent>
      <IonList>
        <IonItem routerLink="/home">Home</IonItem>
        <IonItem routerLink="/movies">Movies</IonItem>
        <IonItem routerLink="/about">About</IonItem>
      </IonList>
    </IonContent>
  </IonMenu>
);

export default Menu;
