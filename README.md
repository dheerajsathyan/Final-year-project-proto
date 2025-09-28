# Physiotherapy Exercise Recommendation System

A prototype web application that demonstrates a physiotherapy exercise recommendation system based on simulated EEG/ECG data analysis.

## Features

### 🧠 Signal Simulation
- **EEG Signal**: Generates realistic electroencephalogram data with alpha, beta, and theta wave components
- **ECG Signal**: Creates electrocardiogram-like signals with QRS complexes and T waves
- **Dynamic Visualization**: Interactive charts using Chart.js with real-time updates

### 📊 AI Prediction System
- **Stroke Severity Grading**: Hardcoded predictions (0-5 scale)
- **Brain Sparsity Scoring**: Numerical assessment (0-1 scale)
- **Signal-Specific Results**: Different predictions for EEG vs ECG signals

### 💪 Exercise Recommendations
- **Grade-Based System**: Recommendations tailored to severity levels
- **Comprehensive Lists**: From gentle stretching to intensive rehabilitation
- **Professional Categorization**: Evidence-based exercise selection

### 👨‍⚕️ Clinician Override
- **Manual Grade Adjustment**: Clinicians can override AI predictions
- **Comments Section**: Space for clinical reasoning and observations
- **Form Validation**: Ensures proper input values

### 🎨 Modern UI/UX
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Professional Styling**: Clean, medical-grade interface
- **Smooth Animations**: Engaging user interactions
- **Accessibility**: Clear labels and intuitive navigation

## Technical Stack

- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with gradients and animations
- **Bootstrap 5**: Responsive grid system and components
- **Chart.js**: Interactive data visualization
- **Font Awesome**: Professional icons
- **Vanilla JavaScript**: No frameworks required

## File Structure

```
physiotherapy-system/
├── index.html          # Main application file
├── styles.css          # Custom styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## How to Use

1. **Open the Application**: Simply open `index.html` in any modern web browser
2. **Simulate Signals**: Click either "Simulate EEG Signal" or "Simulate ECG Signal" buttons
3. **View Results**: Watch as the system generates predictions and recommendations
4. **Override Predictions**: Use the clinician form to manually adjust severity grades
5. **Submit Override**: Complete the form and submit for confirmation

## Signal Types & Predictions

### EEG Signal
- **Severity Grade**: 3/5 (Moderate impairment)
- **Brain Sparsity**: 0.65
- **Recommended Exercises**: Light resistance training, Balance exercises, Functional movement training, Endurance building activities

### ECG Signal
- **Severity Grade**: 1/5 (Minimal impairment)
- **Brain Sparsity**: 0.22
- **Recommended Exercises**: Gentle stretching, Range of motion exercises, Balance training with support, Light aerobic activity

## Exercise Categories by Severity

- **Grade 0-1**: Gentle stretching, Range of motion exercises, Breathing exercises
- **Grade 2-3**: Light resistance training, Balance exercises, Coordination training
- **Grade 4-5**: Moderate resistance training, Gait training, Advanced rehabilitation

## Browser Compatibility

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## Development Notes

This is a **frontend-only prototype** designed for demonstration purposes. Key considerations:

- No actual AI/ML models are implemented
- All predictions are hardcoded based on signal type
- No data persistence or backend communication
- Simulated processing delays for realistic user experience
- Chart.js provides smooth, responsive data visualization

## Future Enhancements

Potential improvements for a production system:
- Integration with real EEG/ECG devices
- Machine learning model implementation
- Database storage for patient records
- User authentication and role management
- Export functionality for reports
- Real-time signal processing
- Multi-patient management system

## License

This prototype is created for educational and demonstration purposes.

