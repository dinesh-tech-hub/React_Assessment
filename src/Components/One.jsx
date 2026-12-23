import React from 'react';

function Student(props) {
    return(
        <div>
            <h2>StudentCard List</h2>
            <h3>Name: {props.name}</h3>
            <h3>Department: {props.department}</h3>
            <h3>CGPA: {props.cgpa}</h3>
            <h3>===================================</h3>
        </div>
    )
}

export default Student