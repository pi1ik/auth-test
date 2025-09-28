Внес изменения по задаче с собеседования:

1. Один общий эндпоинт в моках "/api/auth"
2. Один хук обработки запроса useLogin
3. В компоненте Auth хендлер handleLogin отправляет данные и на этапе логина, и на этапе OTP
4. На этапе OTP отправляется код, логин и пароль


Моки для авторизации (Login + OTP)

Этап 1. Логин

  ---------------------------------------------------------------------------------
  Email                  Статус   Ответ                 Описание ошибки
  ---------------------- -------- --------------------- ---------------------------
  info@mail.com + 123456 200      { success: true,      Успешный вход
                                  token: “mock-token” } 

  Любой другой           401      { success: false,     Неправильные логин или
  email/password                  message: “Invalid     пароль
                                  credentials” }        

  blocked@mail.com       423      { success: false,     Аккаунт заблокирован
                                  message: “Account     
                                  locked” }             

  notverified@mail.com   403      { success: false,     Email не подтверждён
                                  message: “Account not 
                                  verified, check your  
                                  email” }              

  toomany@mail.com       429      { success: false,     Слишком много попыток входа
                                  message: “Too many    
                                  attempts, try again   
                                  later” }              

  server@mail.com        500      { success: false,     Внутренняя ошибка сервера
                                  message: “Internal    
                                  server error” }       

  unavailable@mail.com   503      { success: false,     Сервис временно недоступен
                                  message: “Service     
                                  unavailable” }        

  timeout@mail.com       408      { success: false,     Таймаут запроса (эмуляция
                                  message: “Request     долгого ответа)
                                  timeout” }            

  Ошибка парсинга        520      { success: false,     Сетевая ошибка или
  JSON/сеть                       message: “Network     некорректный запрос
                                  error” }        

  ---------------------------------------------------------------------------------

------------------------------------------------------------------------

Этап 2. Ввод OTP

  -------------------------------------------------------------------------------
  Код OTP     Статус   Ответ                     Описание ошибки
  ----------- -------- ------------------------- --------------------------------
  123456      200      { success: true, token:   Успешная проверка
                       “mock-token” }            

  000000      400      { success: false,         Неверный код
                       message: “Invalid code” } 

  111111      410      { success: false,         Код просрочен
                       message: “Code expired” } 

  222222      409      { success: false,         Код уже использован
                       message: “Code already    
                       used” }                   

  333333      429      { success: false,         Слишком много неверных вводов
                       message: “Too many        
                       attempts” }               

  444444      423      { success: false,         Аккаунт заблокирован
                       message: “Account locked” 
                       }                         

  555555      500      { success: false,         Ошибка на сервере
                       message: “Internal server 
                       error” }                  

  666666      503      { success: false,         Сервис временно недоступен
                       message: “Service         
                       unavailable” }            

  777777      408      { success: false,         Таймаут запроса (имитация
                       message: “Request         задержки > 6 сек)
                       timeout” }                

  Любой       400      { success: false,         Неверный или пустой код
  другой               message: “Invalid code” } 

  Ошибка      520      { success: false,         Сетевая ошибка или некорректный
  парсинга             message: “Network error”  запрос
  JSON/сеть            }                         

  
  -------------------------------------------------------------------------------
