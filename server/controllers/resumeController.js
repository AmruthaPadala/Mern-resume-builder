import Resume from '../models/Resume.js';

export const saveResume = async (req, res) => {
    try {
        const {
            resumeType,
            fullName,
            email,
            jobTitle,
            phone,
            location,
            linkedinUrl,
            githubUrl,
            portfolioUrl,
            summary,
            technicalSkills,
            softSkills,
            languages,
            education,
            projects,
            experience,
            certifications,
            achievements
        } = req.body;

        // Validation
        if (!resumeType || !fullName || !email) {
            return res.status(400).json({ message: 'Missing required fields (resumeType, fullName, email)' });
        }

        const newResume = new Resume({
            resumeType,
            fullName,
            email,
            jobTitle,
            phone,
            location,
            linkedinUrl,
            githubUrl,
            portfolioUrl,
            summary,
            technicalSkills,
            softSkills,
            languages,
            education,
            projects,
            experience,
            certifications,
            achievements
        });

        const savedResume = await newResume.save();

        res.status(201).json({
            message: 'Resume saved successfully',
            resume: savedResume
        });

    } catch (error) {
        console.error('Error saving resume:', error);
        res.status(500).json({ message: 'Server error saving resume' });
    }
};

export const getLatestResume = async (req, res) => {
    try {
        const latestResume = await Resume.findOne().sort({ _id: -1 });

        if (!latestResume) {
            return res.status(404).json({ message: 'No resume found' });
        }

        res.status(200).json(latestResume);
    } catch (error) {
        console.error('Error fetching latest resume:', error);
        res.status(500).json({ message: 'Server error fetching resume' });
    }
};
