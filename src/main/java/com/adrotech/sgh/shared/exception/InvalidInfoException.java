package com.adrotech.sgh.shared.exception;

import lombok.Getter;

@Getter
public class InvalidInfoException extends RuntimeException {

    private final String field;

    public InvalidInfoException(String message) {
        super(message);
        this.field = "both";
    }

    public InvalidInfoException(String message, String field) {
        super(message);
        this.field = field;
    }

}
