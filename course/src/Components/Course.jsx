import React from 'react';

const Course = (props) => {
    const { domain = 'course' } = props;
    return (
        <div>
            <h2>This is course component from course app!</h2>
            <p>Domain: {domain}</p>
        </div>
    )
};

export default Course;