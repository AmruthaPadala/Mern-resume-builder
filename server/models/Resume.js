import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema({
    resumeType: {
        type: String,
        required: true,
        enum: ['fresher', 'experienced']
    },
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    jobTitle: {
        type: String
    },
    phone: {
        type: String
    },
    location: {
        type: String
    },
    linkedinUrl: {
        type: String
    },
    githubUrl: {
        type: String
    },
    portfolioUrl: {
        type: String
    },
    summary: {
        type: String
    },
    technicalSkills: [String],
    softSkills: [String],
    languages: [String],
    education: [{
        institution: String,
        degree: String,
        fieldOfStudy: String,
        year: String,
        gpa: String
    }],
    projects: [{
        title: String,
        description: String,
        technologies: [String],
        link: String
    }],
    experience: [{
        company: String,
        role: String,
        duration: String,
        description: String
    }],
    certifications: [{
        name: String,
        organization: String,
        year: String
    }],
    achievements: [{
        title: String,
        description: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Resume = mongoose.model('Resume', resumeSchema);

export default Resume;
