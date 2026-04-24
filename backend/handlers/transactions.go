package handlers

import (
	"backendAPI/db"
	"backendAPI/middleware"
	"encoding/json"
	"net/http"
	"strconv"
)

type CreateTransactionRequest struct {
	Name string `json:"name"`
	Category   string `json:"transactionCategory"`
	Date string `json:"date"`
	Amount float64 `json:"amount"`
	Recurring bool `json:"recurring"`
}

type EditTransactionRequest struct {
	Id int `json:"id"`
	Name string `json:"name"`
	Category   string `json:"transactionCategory"`
	Date string `json:"date"`
	Amount float64 `json:"amount"`
	Recurring bool `json:"recurring"`
}

func CreateTransaction(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	userID := r.Context().Value(middleware.UserIdKey).(int)

	var req CreateTransactionRequest
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if req.Name == "" {
		http.Error(w, "Name is required", http.StatusBadRequest)
		return
	}
	if req.Category == "" {
		http.Error(w, "Category is required", http.StatusBadRequest)
		return
	}
	if req.Date == "" {
		http.Error(w, "Date is required", http.StatusBadRequest)
		return
	}

	err = db.CreateTransaction(userID, req.Name, req.Category,req.Date, req.Amount, req.Recurring);
	if err != nil {
		http.Error(w, err.Error(), http.StatusConflict)
		return
	}

	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{"message": "Transaction created successfully"})
}

func EditTransaction(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPut {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	userID := r.Context().Value(middleware.UserIdKey).(int)

	var req EditTransactionRequest
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if req.Name == "" {
		http.Error(w, "Name is required", http.StatusBadRequest)
		return
	}
	if req.Category == "" {
		http.Error(w, "Category is required", http.StatusBadRequest)
		return
	}
	if req.Date == "" {
		http.Error(w, "Date is required", http.StatusBadRequest)
		return
	}

	err = db.EditTransaction(userID, req.Id, req.Name, req.Category,req.Date, req.Amount, req.Recurring);
	if err != nil {
		http.Error(w, err.Error(), http.StatusConflict)
		return
	}

	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(map[string]string{"message": "Transaction edited successfully"})
}

func DeleteTransaction(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodDelete {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	userID := r.Context().Value(middleware.UserIdKey).(int)

	transactionIdStr := r.URL.Query().Get("id")

	transactionId, e := strconv.Atoi(transactionIdStr);
	if e != nil {
		http.Error(w, "Invalid transactionId", http.StatusBadRequest)
		return;
	}

	err := db.DeleteTransaction(userID, transactionId);
	if err != nil {
		http.Error(w, err.Error(), http.StatusConflict)
		return
	}

	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(map[string]string{"message": "Transaction deleted successfully"})
}

func GetTransaction(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	sortBy := r.URL.Query().Get("sortBy")

	category := r.URL.Query().Get("category")

	userID := r.Context().Value(middleware.UserIdKey).(int)

	pageStr := r.URL.Query().Get("page")
	
	pageSizeStr := r.URL.Query().Get("pageSize")

	name := r.URL.Query().Get("name")

	if pageStr == "" {
        pageStr = "1"
    }

	if pageSizeStr == ""{
		pageSizeStr = "10"
	}
	
	page, e := strconv.Atoi(pageStr)
	if e != nil || page < 1 {
		http.Error(w, "Invalid Page number", http.StatusBadRequest)
		return
	}

	pageSize, e := strconv.Atoi(pageSizeStr)
	if e != nil || pageSize < 1 {
		http.Error(w, "Invalid PageSize number", http.StatusBadRequest)
		return
	}
	
	transactions, err := db.GetTransaction(userID, sortBy, category, page, pageSize, name)
	if err != nil {
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}

	json.NewEncoder(w).Encode(transactions)
}

func GetTotalTransactionCount(w http.ResponseWriter, r *http.Request){
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	category := r.URL.Query().Get("category")

	userID := r.Context().Value(middleware.UserIdKey).(int)

	name := r.URL.Query().Get("name")

	count, err := db.GetTotalTransactionCount(userID, category, name)
	if err!=nil{
		http.Error(w, err.Error(), http.StatusNotFound)
		return
	}

	json.NewEncoder(w).Encode(count)
}