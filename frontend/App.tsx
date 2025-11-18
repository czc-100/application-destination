import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import UserStatusForm from './components/UserStatusForm';
import './App.css';

const App: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={UserStatusForm} />
            </Switch>
        </Router>
    );
};

export default App;