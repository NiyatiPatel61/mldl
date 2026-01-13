"""
Data Preprocessing Module for Cardiovascular Disease Prediction
Handles data cleaning, feature engineering, and preprocessing pipeline
"""

import pandas as pd
import numpy as np
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler


def fix_blood_pressure_values(val):
    """Fix erroneous blood pressure values (common data quality issue)"""
    if val > 10000:
        return val / 100
    if val > 4000:
        return val / 100
    if val > 300:
        return val / 10
    return val


def clean_blood_pressure(df):
    """Clean and fix blood pressure columns"""
    df_clean = df.copy()
    
    # Fix large values
    df_clean['ap_hi'] = df_clean['ap_hi'].apply(fix_blood_pressure_values)
    df_clean['ap_lo'] = df_clean['ap_lo'].apply(fix_blood_pressure_values)
    
    # Remove invalid values
    valid_sys = (df_clean['ap_hi'] >= 60) & (df_clean['ap_hi'] < 250)
    valid_dia = (df_clean['ap_lo'] >= 40) & (df_clean['ap_lo'] < 160)
    df_clean = df_clean[valid_sys & valid_dia].copy()
    
    # Fix swapped values (where systolic < diastolic)
    mask_swap = df_clean['ap_hi'] < df_clean['ap_lo']
    df_clean.loc[mask_swap, ['ap_hi', 'ap_lo']] = df_clean.loc[mask_swap, ['ap_lo', 'ap_hi']].values
    
    return df_clean


def preprocess_data(df):
    """
    Complete preprocessing pipeline for cardiovascular dataset
    
    Args:
        df: Raw dataframe with cardio_train.csv structure
        
    Returns:
        df_processed: Cleaned and feature-engineered dataframe
    """
    df_processed = df.copy()
    
    # Drop ID column if exists
    if 'id' in df_processed.columns:
        df_processed = df_processed.drop('id', axis=1)
    
    # Convert age from days to years
    df_processed['age'] = (df_processed['age'] / 365.25).round().astype(int)
    
    # Convert gender: 2 -> 0 (Female), 1 -> 1 (Male) 
    df_processed['gender'] = df_processed['gender'].apply(lambda x: 1 if x == 2 else 0)
    
    # Clean blood pressure
    df_processed = clean_blood_pressure(df_processed)
    
    # Calculate BMI
    df_processed['bmi'] = df_processed['weight'] / ((df_processed['height'] / 100) ** 2)
    
    # Remove duplicates (keeping first occurrence)
    # Exclude 'cardio' column when checking for duplicates
    cols_to_check = [col for col in df_processed.columns if col != 'cardio']
    
    # Remove conflicting duplicates (same features, different labels)
    dups = df_processed[df_processed.duplicated(subset=cols_to_check, keep=False)]
    
    if len(dups) > 0:
        conflicting = dups.groupby(cols_to_check)['cardio'].nunique()
        conflicting_indices = conflicting[conflicting == 2].index
        
        # Remove rows with conflicting labels
        df_processed = df_processed[
            ~df_processed.set_index(cols_to_check).index.isin(conflicting_indices)
        ]
    
    # Remove remaining duplicates
    df_processed = df_processed.drop_duplicates(subset=cols_to_check, keep='first')
    
    return df_processed


def get_preprocessor():
    """
    Create sklearn preprocessor pipeline
    
    Returns:
        preprocessor: ColumnTransformer with StandardScaler for numerical features
    """
    num_cols = ['height', 'weight', 'age', 'ap_hi', 'ap_lo', 'bmi']
    ord_cols = ['cholesterol', 'gluc']
    bin_cols = ['gender', 'smoke', 'alco', 'active']
    
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), num_cols),
            ('ord', 'passthrough', ord_cols),
            ('bin', 'passthrough', bin_cols)
        ],
        remainder='drop'
    )
    
    return preprocessor


def prepare_features_for_prediction(data_dict):
    """
    Prepare input data dictionary for model prediction
    
    Args:
        data_dict: Dictionary with user input
        
    Returns:
        pd.DataFrame: Formatted dataframe ready for model
    """
    # Calculate BMI
    height_m = data_dict['height'] / 100
    bmi = data_dict['weight'] / (height_m ** 2)
    
    # Prepare feature array matching training data
    features = pd.DataFrame({
        'height': [data_dict['height']],
        'weight': [data_dict['weight']],
        'age': [data_dict['age']],
        'ap_hi': [data_dict['ap_hi']],
        'ap_lo': [data_dict['ap_lo']],
        'bmi': [bmi],
        'cholesterol': [data_dict['cholesterol']],
        'gluc': [data_dict['gluc']],
        'gender': [data_dict['gender']],
        'smoke': [data_dict['smoke']],
        'alco': [data_dict['alco']],
        'active': [data_dict['active']]
    })
    
    return features
