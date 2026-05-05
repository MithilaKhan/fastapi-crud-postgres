import database_models 
from fastapi import FastAPI,Depends 
from fastapi.middleware.cors import CORSMiddleware
from models import Product ; 
from database import engine,SessionLocal 
from sqlalchemy.orm import Session

app = FastAPI() 

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

database_models.Base.metadata.create_all(bind=engine) 

@app.get("/")
def greet():
    return "Hello, World!" 

products = [
    Product(id=1, name="Laptop", price=999.99, description="A high-performance laptop", quantity=10),
    Product(id=2, name="Smartphone", price=499.99, description="A powerful smartphone", quantity=20),
    Product(id=3, name="Headphones", price=199.99, description="Noise-cancelling headphones", quantity=15)
] 

def get_db():
   db = SessionLocal() 
   try: 
      yield db
   finally:
      db.close()  

def init_db():
   db = SessionLocal()  
   count = db.query(database_models.Product).count() 

   if count ==0:   
       for product in products: 
          db.add(database_models.Product(**product.model_dump()))

       db.commit()

init_db() 


@app.get("/products") 
def get_all_products(db:Session = Depends(get_db)): 
    db_products = db.query(database_models.Product).all()
    return db_products 

@app.get("/product/{id}")
def get_product_by_id(id:int , db:Session = Depends(get_db)): 
     db_product_by_id =db.query(database_models.Product).filter(database_models.Product.id == id).first()
     if db_product_by_id: 
         return db_product_by_id

     return "product not found" 

@app.post("/products")
def create_product(product:Product , db:Session=Depends(get_db)): 
   db.add(database_models.Product(**product.model_dump()))
   db.commit()
   return  product 


@app.put("/products/{id}")
def update_product(id:int , product:Product , db:Session=Depends(get_db)): 
    db_update_product = db.query(database_models.Product).filter(database_models.Product.id == id).first() 
    if db_update_product:
       db_update_product.name = product.name
       db_update_product.description = product.description
       db_update_product.price=product.price
       db_update_product.quantity=product.quantity
       db.commit()
       return "product update successfully"
    return "Not found product" 
   
@app.delete("/products/{id}")

def delete_product(id:int,db:Session=Depends(get_db)):
    db_product_delete=db.query(database_models.Product).filter(database_models.Product.id == id).first() 
    if db_product_delete:
         db.delete(db_product_delete)
         db.commit()
         return "Deleted product  successfully" 
      
    return "No product found"