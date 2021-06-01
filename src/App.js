import React, {useState} from 'react';
import { BrowserRouter, Route } from 'react-router-dom';
import Header from './component/Header/Header';
import Home from './component/Home/Home';
import Services from './component/Services/Services';
import Contacts from './component/Contacts/Contacts';
import './App.scss';
import Menu from './component/Menu/Menu';
import Booking from './component/Booking/Booking';
import Dashboard from './component/Dashboard/Dashboard';

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <BrowserRouter>
    <div className="app">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
      <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
        <div className="sections">
          <Route exact path="/" component={Home} />
          <Route exact path="/services" component={Services} /> 
          <Route exact path="/booking" component={Booking} /> 
          <Route exact path="/dashboard" component={Dashboard} />
          <Route exact path="/contacts" component={Contacts} />
          {/* <Home />
          <Services /> */}
        </div>
    </div>
    </BrowserRouter>
  );
}

export default App;
