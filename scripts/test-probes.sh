#!/bin/bash

echo "🧪 Testing K8s probes..."

BASE_URL="${BASE_URL:-http://localhost:3000}"

echo ""
echo "1️⃣  Testing Liveness Probe (healthz)..."
curl -s "$BASE_URL/healthz" | jq .
echo ""

echo "2️⃣  Testing Readiness Probe (readyz)..."
curl -s "$BASE_URL/readyz" | jq .
echo ""

echo "3️⃣  Testing Health Check..."
curl -s "$BASE_URL/health" | jq .
echo ""

echo "4️⃣  Testing App Info..."
curl -s "$BASE_URL/api/info" | jq .
echo ""

echo "✅ All tests completed!"
