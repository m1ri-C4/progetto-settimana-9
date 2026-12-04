import { Component } from "react";
import Navigation from "./components/fixedComponents/Navigation";
import Footer from "./components/fixedComponents/Footer";
import Home from "./components/fixedComponents/Home";
import "./App.css";

class App extends Component {
    state = {query: ""};

    render() {
        return (
            <>
                <Navigation query={this.state.query}  changeQuery={(value) => this.setState({ query: value })}/>
                <Home query={this.state.query} />
                <Footer />
            </>
        );
    }
}

export default App;