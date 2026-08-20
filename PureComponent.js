import React from "react";

class User extends React.PureComponent {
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

class PureComponent extends React.Component {
  state = {
    count: 0,
  };

  render() {
    console.log("PureComponent console");
    return (
      <div>
        <h1>Pure Component </h1>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Count: {this.state.count}
        </button>

        <User name="Sanjay" age={25} />
      </div>
    );
  }
}

export default PureComponent;
