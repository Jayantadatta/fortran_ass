program a7q3
    implicit none
    integer, parameter :: n = 4
    integer :: i, k
    real(8) :: a(n,n+1), x(n), y(n), err
    open(10, file='in7q3.txt')
    open(20, file='out7q3.txt')
    do i = 1, n
        read(10,*) a(i,:)
    end do
    x = 0
    err = 1
    k = 0
    write(20,*) 'Jacobi method, TOL = 1e-3'
    write(20,'(a)') '   k        T1          T2          T3          T4       Error'
    write(20,'(i4,4f12.6)') k, x
    do while (err >= 1d-3)
        k = k + 1
        do i = 1, n
            y(i) = (a(i,n+1) - sum(a(i,1:n)*x) + a(i,i)*x(i))/a(i,i)
        end do
        err = maxval(abs(y - x))
        x = y
        write(20,'(i4,5f12.6)') k, x, err
    end do
    write(20,'(/,a,i3,a)') ' Converged after', k, ' iterations:'
    write(20,'(4(a,i1,a,f10.6))') (' T', i, ' =', x(i), i = 1, n)
end program a7q3
