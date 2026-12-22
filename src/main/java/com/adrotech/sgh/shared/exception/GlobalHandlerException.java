package com.adrotech.sgh.shared.exception;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.LockedException;
import org.springframework.transaction.TransactionSystemException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalHandlerException {
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Object> handlerGenericException(Exception e) {
        return buildResponse(HttpStatus.INTERNAL_SERVER_ERROR, "Ocorreu um erro interno inesperado: " + e.getMessage());
    }

    @ExceptionHandler(AlreadyExistsException.class)
    public ResponseEntity<Object> handlerAlreadyExistsException(AlreadyExistsException e) {
        return buildResponse(HttpStatus.CONFLICT, e.getMessage());
    }

    @ExceptionHandler({ InvalidInfoException.class, IllegalArgumentException.class })
    public ResponseEntity<Object> handlerInvalidInfoException(RuntimeException e) {
        if (e instanceof InvalidInfoException invalidEx) {
            return buildResponse(HttpStatus.BAD_REQUEST, invalidEx.getMessage(), invalidEx.getField());
        }
        return buildResponse(HttpStatus.BAD_REQUEST, e.getMessage(), "both");
    }

    @ExceptionHandler(InvalidRoleException.class)
    public ResponseEntity<Object> handlerInvalidRoleException(InvalidRoleException e) {
        return buildResponse(HttpStatus.UNPROCESSABLE_CONTENT, e.getMessage());
    }

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<Object> handlerNotFoundException(NotFoundException e) {
        return buildResponse(HttpStatus.NOT_FOUND, e.getMessage());
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<Object> handlerBadCredentialsException(BadCredentialsException e) {
        return buildResponse(HttpStatus.UNAUTHORIZED, "Senha incorrecta", "password");
    }

    @ExceptionHandler({ DisabledException.class, LockedException.class })
    public ResponseEntity<Object> handlerAccountStatusException(RuntimeException e) {
        return buildResponse(HttpStatus.UNAUTHORIZED,
                "Esta conta está inativa ou bloqueada. Contacte o administrador.");
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<Object> handlerAccessDeniedException(AccessDeniedException e) {
        return buildResponse(HttpStatus.FORBIDDEN,
                "Acesso negado: você não tem permissão para executar esta operação.");
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Object> handlerValidationException(MethodArgumentNotValidException e) {
        var fieldError = e.getBindingResult().getFieldErrors().stream().findFirst().orElse(null);
        if (fieldError != null) {
            return buildResponse(
                    HttpStatus.BAD_REQUEST,
                    fieldError.getDefaultMessage(),
                    fieldError.getField());
        }
        return buildResponse(HttpStatus.BAD_REQUEST, "Dados de entrada inválidos.");

    }

    @ExceptionHandler(TransactionSystemException.class)
    public ResponseEntity<Object> handlerTransactionSystemException(TransactionSystemException e) {
        Throwable rootCause = e.getRootCause();
        if (rootCause instanceof InvalidInfoException invalidEx) {
            return buildResponse(HttpStatus.BAD_REQUEST, invalidEx.getMessage(), invalidEx.getField());
        }
        if (rootCause instanceof IllegalArgumentException) {
            return buildResponse(HttpStatus.BAD_REQUEST, rootCause.getMessage(), "both");
        }
        return buildResponse(HttpStatus.INTERNAL_SERVER_ERROR, "Erro ao processar a transação no banco de dados.");

    }

    private ResponseEntity<Object> buildResponse(HttpStatus status, String message) {
        return buildResponse(status, message, null);
    }

    private ResponseEntity<Object> buildResponse(HttpStatus status, String message, String field) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("timestamp", Instant.now());
        response.put("status", status.value());
        response.put("error", status.getReasonPhrase());
        response.put("message", message);
        if (field != null) {
            response.put("field", field);
        }
        return new ResponseEntity<>(response, status);
    }
}
