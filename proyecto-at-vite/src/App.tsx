// src/App.tsx - Mínimo con redirección automática a Login
import React, { useEffect } from 'react';
import { IonApp, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Redirect } from 'react-router-dom';

import Welcome from './pages/Welcome';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Register from './pages/Register';

setupIonicReact();

const App = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <Route exact path="/welcome" component={Welcome} />
        <Route exact path="/login" component={Login} />
        <Route exact path="/forgot-password" component={ForgotPassword} />
        <Route exact path="/register" component={Register} />
        <Route exact path="/">
          <Redirect to="/welcome" />
        </Route>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
