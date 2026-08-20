import React from "react";

class User extends React.Component {
  render() {
    console.log("User rendered");

    return (
      <div>
        <h2>Name: {this.props.name}</h2>
        <p>Age: {this.props.age}</p>
      </div>
    );
  }
}

class ComponentNormat extends React.Component {
  state = {
    count: 0,
  };

  render() {
    console.log("Component console");
    return (
      <div>
        <h1>Normal Component </h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Count: {this.state.count}
        </button>

        <User name="Sanjay" age={25} />
      </div>
    );
  }
}

export default ComponentNormat;
