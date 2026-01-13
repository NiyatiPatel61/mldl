"""
Deployment Verification Script
Tests all API endpoints to ensure the backend is ready for deployment
"""

import requests
import json
import sys

BASE_URL = "http://127.0.0.1:5000"

def test_health():
    """Test health endpoint"""
    print("\n1. Testing Health Endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/api/health", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"   ✅ Health check passed")
            print(f"   📊 Models loaded: {data['models_loaded']}")
            print(f"   🎯 Active model: {data['active_model']}")
            return True
        else:
            print(f"   ❌ Health check failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"   ❌ Error: {str(e)}")
        return False

def test_models_list():
    """Test models listing endpoint"""
    print("\n2. Testing Models List Endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/api/models", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"   ✅ Models list retrieved")
            print(f"   📋 Available models: {data['trained_count']}")
            for model in data['available_models']:
                status = "✅" if model['trained'] else "⚠️"
                active = "🎯" if model['active'] else "  "
                print(f"      {status} {active} {model['name']}")
            return True
        else:
            print(f"   ❌ Failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"   ❌ Error: {str(e)}")
        return False

def test_prediction():
    """Test prediction endpoint"""
    print("\n3. Testing Prediction Endpoint...")
    try:
        # Sample patient data
        test_data = {
            "age": 50,
            "gender": 1,
            "height": 170,
            "weight": 75,
            "ap_hi": 140,
            "ap_lo": 90,
            "cholesterol": 2,
            "gluc": 1,
            "smoke": 0,
            "alco": 0,
            "active": 1
        }
        
        response = requests.post(
            f"{BASE_URL}/api/predict",
            json=test_data,
            headers={'Content-Type': 'application/json'},
            timeout=5
        )
        
        if response.status_code == 200:
            data = response.json()
            print(f"   ✅ Prediction successful")
            print(f"   🔮 Prediction: {'High Risk' if data['prediction'] == 1 else 'Low Risk'}")
            print(f"   📊 Risk Probability: {data['risk_probability']:.2%}")
            print(f"   ⚠️  Risk Level: {data['risk_level']}")
            print(f"   🎯 Model used: {data['model_used']}")
            return True
        else:
            print(f"   ❌ Prediction failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Error: {str(e)}")
        return False

def test_statistics():
    """Test statistics endpoint"""
    print("\n4. Testing Statistics Endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/api/stats", timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"   ✅ Statistics retrieved")
            print(f"   📊 Total samples: {data['total_samples']}")
            print(f"   ❤️  Positive cases: {data['positive_cases']}")
            print(f"   💚 Negative cases: {data['negative_cases']}")
            print(f"   📈 Prevalence: {data['prevalence']:.2%}")
            return True
        else:
            print(f"   ❌ Failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"   ❌ Error: {str(e)}")
        return False

def main():
    """Run all verification tests"""
    print("="*60)
    print("  CardioVision AI - Deployment Verification")
    print("="*60)
    
    tests = [
        ("Health Check", test_health),
        ("Models List", test_models_list),
        ("Prediction", test_prediction),
        ("Statistics", test_statistics)
    ]
    
    results = []
    for test_name, test_func in tests:
        result = test_func()
        results.append((test_name, result))
    
    # Summary
    print("\n" + "="*60)
    print("  Verification Summary")
    print("="*60)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"  {status}: {test_name}")
    
    print(f"\n  Total: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n  🎉 All tests passed! Backend is ready for deployment.")
        print("="*60)
        return 0
    else:
        print("\n  ⚠️  Some tests failed. Please fix the issues before deploying.")
        print("="*60)
        return 1

if __name__ == "__main__":
    sys.exit(main())
