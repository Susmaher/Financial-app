package main

import (
	"backendAPI/db"
	"backendAPI/handlers"
	"backendAPI/middleware"
	"fmt"
	"net/http"
	"time"
)

func main() {
	db.Connect()
	//auth endpoints
	http.HandleFunc("/register", middleware.CORS(handlers.Register))
	http.HandleFunc("/login", middleware.CORS(handlers.Login))
	http.HandleFunc("/profile", middleware.CORS(middleware.RequireAuth(handlers.Profile)))
	http.HandleFunc("/logout", middleware.CORS(middleware.RequireAuth(handlers.Logout)))

	//transaction endpoints
	http.HandleFunc("/transaction/create", middleware.CORS(middleware.RequireAuth(handlers.CreateTransaction)))
	http.HandleFunc("/transaction/edit", middleware.CORS(middleware.RequireAuth(handlers.EditTransaction)))
	http.HandleFunc("/transaction/delete", middleware.CORS(middleware.RequireAuth(handlers.DeleteTransaction)))
	http.HandleFunc("/transaction/get", middleware.CORS(middleware.RequireAuth(handlers.GetTransaction)))
	http.HandleFunc("/transaction/getCount", middleware.CORS(middleware.RequireAuth(handlers.GetTotalTransactionCount)))

	//budget endpoints
	http.HandleFunc("/budget/create", middleware.CORS(middleware.RequireAuth(handlers.CreateBudget)))


	http.HandleFunc("/profile/me", middleware.CORS(middleware.RequireAuth(handlers.GetProfile)))
	
	go func() {
	    for range time.Tick(1 * time.Hour) {
	        db.DeleteExpiredSessions()
	    }
	}()

	fmt.Println("Server starting on port 8080...")
	http.ListenAndServe(":8080", nil)
}