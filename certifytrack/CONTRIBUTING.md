# Contributing to CertifyTrack

Thank you for your interest in contributing to CertifyTrack! This document provides guidelines for contributing to the project.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/certifytrack.git
   cd certifytrack
   ```
3. **Create a new branch** for your feature or bugfix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Setup

### Prerequisites
- Python 3.10+
- Node.js 16+
- Git

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python seed_data.py
```

### Frontend Setup
```bash
cd frontend
npm install
```

### Running the Application
```bash
# Terminal 1 - Backend
cd backend
uvicorn main:app --reload

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Development Guidelines

### Code Style

#### Python (Backend)
- Follow PEP 8 style guidelines
- Use type hints where appropriate
- Keep functions focused and single-purpose
- Use meaningful variable and function names
- Add docstrings for complex functions

#### JavaScript/React (Frontend)
- Use ES6+ features
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use meaningful component and variable names

### Commit Messages
Use clear, descriptive commit messages:
```
feat: add certificate verification endpoint
fix: resolve CORS issue with frontend requests
docs: update installation instructions
refactor: improve error handling in auth middleware
```

### Pull Request Process

1. **Update your branch** with the latest main:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Test your changes thoroughly**:
   - Run the backend server and ensure no errors
   - Test the frontend functionality
   - Verify the complete user workflow works

3. **Create a Pull Request**:
   - Provide a clear title and description
   - Reference any related issues
   - Include screenshots for UI changes
   - List any breaking changes

4. **Respond to feedback**:
   - Address review comments promptly
   - Make requested changes
   - Re-request review when ready

## Bug Reports

When reporting bugs, please include:

- **Description**: Clear description of the issue
- **Steps to Reproduce**: Detailed steps to reproduce the bug
- **Expected Behavior**: What you expected to happen
- **Actual Behavior**: What actually happened
- **Environment**: OS, Python version, Node.js version, browser
- **Screenshots**: If applicable
- **Logs**: Relevant error messages or logs

## Feature Requests

When requesting features:

- **Use Case**: Describe the problem this feature would solve
- **Proposed Solution**: Your suggested approach
- **Alternatives**: Other solutions you've considered
- **Additional Context**: Any other relevant information

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect different viewpoints and experiences

## Areas for Contribution

### High Priority
- **Testing**: Add unit tests and integration tests
- **Documentation**: Improve API documentation
- **Security**: Enhance authentication and validation
- **Performance**: Optimize database queries and frontend rendering

### Features
- **Email Notifications**: Send notifications for activity approvals
- **File Upload**: Handle activity proof file uploads
- **Activity Categories**: Expand and manage activity categories
- **Bulk Operations**: Bulk approve/reject activities
- **Analytics Dashboard**: Activity and certificate analytics
- **API Rate Limiting**: Implement rate limiting for security

### UI/UX Improvements
- **Mobile Responsiveness**: Improve mobile experience
- **Accessibility**: Add ARIA labels and keyboard navigation
- **Dark Mode**: Add dark theme option
- **Internationalization**: Support multiple languages

## Questions?

If you have questions about contributing:

1. Check existing issues and discussions
2. Create a new issue with the "question" label
3. Reach out to the maintainers

Thank you for contributing to CertifyTrack!