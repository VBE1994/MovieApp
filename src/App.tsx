import React from "react";
import {
  IonApp,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonLabel
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Route } from "react-router-dom";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import About from "./pages/About";

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route path="/home" component={Home} exact />
          <Route path="/movies" component={Movies} exact />
          <Route path="/about" component={About} exact />
          <Route exact path="/" render={() => <Home />} />
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonLabel>Home</IonLabel>
          </IonTabButton>
          <IonTabButton tab="movies" href="/movies">
            <IonLabel>Movies</IonLabel>
          </IonTabButton>
          <IonTabButton tab="about" href="/about">
            <IonLabel>About</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;
