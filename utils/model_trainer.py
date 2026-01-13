"""
Model Training Module
Handles model training, saving, and loading with multiple algorithms
"""

import pickle
import os
import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression, LinearRegression, Ridge, Lasso
from sklearn.preprocessing import PolynomialFeatures
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, AdaBoostClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, classification_report, roc_auc_score, confusion_matrix, precision_score, recall_score, f1_score
from utils.preprocessing import preprocess_data, get_preprocessor


def get_available_models():
    """Return Logistic Regression model configuration"""
    return {
        'logistic_regression': {
            'name': 'Logistic Regression',
            'model': LogisticRegression(max_iter=2000, class_weight='balanced', solver='liblinear', random_state=42),
            'description': 'Simple, efficient, and interpretable binary classification'
        }
    }


def load_data(data_path=None):
    """Load and preprocess data"""
    if data_path is None:
        # Default path relative to project root
        import os
        BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        data_path = os.path.join(BASE_DIR, 'data', 'cardio_train.csv')
    
    df = pd.read_csv(data_path, sep=';')
    df_processed = preprocess_data(df)
    return df_processed


def train_model(model_type='logistic_regression', data_path=None, save_path=None):
    """
    Train cardiovascular disease prediction model
    
    Args:
        model_type: Model type from get_available_models()
        data_path: Path to training data (None for default)
        save_path: Path to save trained model (None for default)
        
    Returns:
        dict: Training results and metrics
    """
    import os
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    if data_path is None:
        data_path = os.path.join(BASE_DIR, 'data', 'cardio_train.csv')
    if save_path is None:
        save_path = os.path.join(BASE_DIR, 'models', f'{model_type}_model.pkl')
    
    # Load and preprocess data
    df = load_data(data_path)
    
    # Prepare features and target
    X = df.drop('cardio', axis=1)
    y = df['cardio']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Get preprocessor
    preprocessor = get_preprocessor()
    
    # Get model
    available_models = get_available_models()
    if model_type not in available_models:
        raise ValueError(f"Model type '{model_type}' not available. Choose from: {list(available_models.keys())}")
    
    model_info = available_models[model_type]
    model = model_info['model']
    
    # Create pipeline
    pipeline = Pipeline([
        ('preprocessor', preprocessor),
        ('model', model)
    ])
    
    # Train
    print(f"Training {model_info['name']}...")
    pipeline.fit(X_train, y_train)
    
    # Evaluate
    y_pred = pipeline.predict(X_test)
    y_pred_proba = pipeline.predict_proba(X_test)[:, 1]
    
    accuracy = accuracy_score(y_test, y_pred)
    auc_score = roc_auc_score(y_test, y_pred_proba)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    
    # Cross-validation score
    try:
        cv_scores = cross_val_score(pipeline, X_train, y_train, cv=5, scoring='accuracy')
        cv_mean = float(cv_scores.mean())
        cv_std = float(cv_scores.std())
    except:
        cv_mean = None
        cv_std = None
    
    # Classification report
    report = classification_report(y_test, y_pred, output_dict=True)
    
    # Confusion matrix
    cm = confusion_matrix(y_test, y_pred)
    
    # Save model
    os.makedirs(os.path.dirname(save_path), exist_ok=True)
    with open(save_path, 'wb') as f:
        pickle.dump(pipeline, f)
    
    results = {
        'model_type': model_type,
        'model_name': model_info['name'],
        'accuracy': float(accuracy),
        'auc_score': float(auc_score),
        'precision': float(precision),
        'recall': float(recall),
        'f1_score': float(f1),
        'cv_mean': cv_mean,
        'cv_std': cv_std,
        'classification_report': report,
        'confusion_matrix': cm.tolist(),
        'training_samples': len(X_train),
        'test_samples': len(X_test),
        'features': list(X.columns),
        'model_path': save_path
    }
    
    print(f"✅ {model_info['name']} trained successfully!")
    print(f"   Accuracy: {accuracy:.4f}")
    print(f"   AUC Score: {auc_score:.4f}")
    print(f"   F1 Score: {f1:.4f}")
    
    return results


def train_all_models(data_path=None):
    """
    Train all available models and compare performance
    
    Returns:
        dict: Results for all models
    """
    available_models = get_available_models()
    all_results = {}
    
    print(f"\n{'='*60}")
    print(f"Training {len(available_models)} models...")
    print(f"{'='*60}\n")
    
    for model_type in available_models.keys():
        try:
            print(f"\n[{list(available_models.keys()).index(model_type) + 1}/{len(available_models)}] {available_models[model_type]['name']}")
            print("-" * 60)
            results = train_model(model_type=model_type, data_path=data_path)
            all_results[model_type] = results
        except Exception as e:
            print(f"❌ Error training {model_type}: {str(e)}")
            all_results[model_type] = {'error': str(e)}
    
    print(f"\n{'='*60}")
    print("Training Complete! Model Comparison:")
    print(f"{'='*60}\n")
    
    # Create comparison table
    comparison_data = []
    for model_type, results in all_results.items():
        if 'error' not in results:
            comparison_data.append({
                'Model': results['model_name'],
                'Accuracy': f"{results['accuracy']:.4f}",
                'AUC': f"{results['auc_score']:.4f}",
                'F1 Score': f"{results['f1_score']:.4f}",
                'Precision': f"{results['precision']:.4f}",
                'Recall': f"{results['recall']:.4f}"
            })
    
    comparison_df = pd.DataFrame(comparison_data)
    print(comparison_df.to_string(index=False))
    print()
    
    return all_results


def load_model(model_path='models/model.pkl'):
    """Load trained model"""
    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model not found at {model_path}. Please train the model first.")
    
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
    
    return model


def predict(model, features):
    """
    Make prediction using trained model
    
    Args:
        model: Trained pipeline model
        features: DataFrame with features
        
    Returns:
        dict: Prediction results with probability and class
    """
    # Get probability
    proba = model.predict_proba(features)[0]
    risk_probability = float(proba[1])  # Probability of cardiovascular disease
    
    # Get prediction
    prediction = int(model.predict(features)[0])
    
    # Risk level
    if risk_probability < 0.3:
        risk_level = "Low"
    elif risk_probability < 0.7:
        risk_level = "Medium"
    else:
        risk_level = "High"
    
    return {
        'prediction': prediction,
        'risk_probability': risk_probability,
        'risk_level': risk_level,
        'confidence': float(max(proba))
    }
