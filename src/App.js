import React, {useState} from 'react';
import { BrowserRouter, Route } from 'react-router-dom';
import Header from './component/Header/Header';
import Home from './component/Home/Home';
import Services from './component/Services/Services';
import Contacts from './component/Contacts/Contacts';
import './App.scss';
import Menu from './component/Menu/Menu';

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
          <Route exact path="/contacts" component={Contacts} />
        </div>
    </div>
    </BrowserRouter>
  );
}

export default App;
