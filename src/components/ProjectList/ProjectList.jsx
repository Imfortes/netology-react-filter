import React from 'react';

function ProjectList({ projects }) {
    return (
        <div style={styles.projectList}>
            {projects.map((project, index) => (
                <div key={index} data-category={project.category}>
                    <img src={project.img} alt={project.category} style={styles.img} />
                </div>
            ))}
        </div>
    );
}

const styles = {
    projectList: {
        marginTop: 40,
        marginBottom: 40,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '0.5rem',
    },
    img: {
        width: '100%',
    }
}

export default ProjectList;