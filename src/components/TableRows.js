import React, { Component } from "react";
import _ from "underscore";

class TableRows extends Component {
  render() {
    return (
      <tr>
        <td></td>
        {this.props.data.map((el, index) => (
          <td>{el.value}</td>
        ))}
      </tr>
    );
  }
}

export default TableRows;
