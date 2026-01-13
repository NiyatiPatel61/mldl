"""
Script to train Logistic Regression model for cardiovascular disease prediction
"""

import sys
import os

# Add project root to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from utils.model_trainer import train_model

if __name__ == '__main__':
    print("\n" + "="*60)
    print("CardioVision AI - Train Logistic Regression Model")
    print("="*60 + "\n")
    
    # Train model
    results = train_model(model_type='logistic_regression')
    
    print("\n" + "="*60)
    print(f"✅ Model Performance:")
    print(f"   Accuracy: {results['accuracy']:.4f}")
    print(f"   AUC Score: {results['auc_score']:.4f}")
    print(f"   F1 Score: {results['f1_score']:.4f}")
    print(f"   Precision: {results['precision']:.4f}")
    print(f"   Recall: {results['recall']:.4f}")
    print("="*60 + "\n")
    
    print("✅ Model saved to 'models/logistic_regression_model.pkl'")
    print("🚀 You can now use the API for predictions!")

