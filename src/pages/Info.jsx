import './info.css';

const Info = () => {
  return (
    <div className="info-container">
      <div className="info-background"></div>
      
      <section className="info-hero">
        <h1 className="hero-title">About This Expense Tracker</h1>
        <p className="hero-subtitle">Your Personal Finance Management Solution</p>
      </section>

      <section className="info-content">
        <div className="info-card card-features">
          <div className="card-icon">📊</div>
          <h2>Key Features</h2>
          <ul className="feature-list">
            <li><strong>Smart Categorization</strong> - Organize expenses by daily, weekly, monthly, and yearly periods</li>
            <li><strong>Real-time Calculations</strong> - Automatic total calculations for each time period</li>
            <li><strong>Easy Management</strong> - Add, view, and delete expenses with intuitive interface</li>
            <li><strong>Responsive Design</strong> - Works seamlessly on all devices and screen sizes</li>
            <li><strong>Data Persistence</strong> - All data stored locally in your browser</li>
          </ul>
        </div>

        <div className="info-card card-how-it-works">
          <div className="card-icon">💡</div>
          <h2>How It Works</h2>
          <p>This application helps you track your spending habits efficiently. Simply add your expenses with details like category, name, amount, and date. The system automatically organizes them into time-based categories for better financial insights.</p>
          <p>Use the delete button on each expense to remove entries you no longer need. All changes are saved automatically in your browser's local storage.</p>
        </div>

        <div className="info-card card-benefits">
          <div className="card-icon">🎯</div>
          <h2>Benefits</h2>
          <ul className="benefit-list">
            <li>Monitor your spending patterns over time</li>
            <li>Identify areas where you can cut costs</li>
            <li>Stay within budget limits</li>
            <li>Make informed financial decisions</li>
            <li>Achieve your savings goals faster</li>
          </ul>
        </div>
      </section>

      <section className="info-card card-creator">
        <div className="card-icon">👨‍💻</div>
        <h2>About the Creator</h2>
        <div className="creator-info">
          <div className="creator-avatar">
            <span>ME</span>
          </div>
          <div className="creator-details">
            <p>Passionate developer dedicated to creating elegant, user-friendly financial tools. This Expense Tracker was built with modern web technologies to provide a seamless experience for managing personal finances.</p>
            <p>The application combines functionality with beautiful design to make expense tracking both practical and enjoyable.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Info;