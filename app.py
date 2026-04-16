from flask import Flask, request, jsonify
from flask_cors import CORS
import time

app = Flask(__name__)
CORS(app)

def bubble_sort(arr):
    a = arr.copy()
    n = len(a)
    for i in range(n):
        for j in range(0, n-i-1):
            if a[j] > a[j+1]:
                a[j], a[j+1] = a[j+1], a[j]
    return a

def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr)//2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] < right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result

@app.route('/compare', methods=['POST'])
def compare():
    arr = request.json['numbers']

    start = time.time()
    bubble_sort(arr)
    bubble_time = time.time() - start

    start = time.time()
    merge_sort(arr)
    merge_time = time.time() - start

    return jsonify({
        "bubble_time": bubble_time,
        "merge_time": merge_time
    })

if __name__ == "__main__":
    app.run(debug=True)