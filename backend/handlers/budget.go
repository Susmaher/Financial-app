package handlers

import (
	"backendAPI/db"
	"backendAPI/middleware"
	"encoding/json"
	"net/http"
)

type CreateBudgetRequest struct {
	Category string `json:"budgetCategory"`
	Maximum float64 `json:"maximum"`
	Theme string `json:"theme"`
}

func CreateBudget(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	userID := r.Context().Value(middleware.UserIdKey).(int)

	var req CreateBudgetRequest
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if req.Theme == "" {
		http.Error(w, "Name is required", http.StatusBadRequest)
		return
	}
	if req.Category == "" {
		http.Error(w, "Category is required", http.StatusBadRequest)
		return
	}

	err = db.CreateBudget(userID, req.Category, req.Maximum, req.Theme);
	if err != nil {
		http.Error(w, err.Error(), http.StatusConflict)
		return
	}

	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{"message": "Budget created successfully"})
}