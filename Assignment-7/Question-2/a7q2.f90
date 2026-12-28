program a7q2
    implicit none
    integer, parameter :: n = 4
    integer :: i, k, p
    real(8) :: a(n,n+1), row(n+1), x(n), m, pi
    open(10, file='in7q2.txt')
    open(20, file='out7q2.txt')
    pi = 4*atan(1d0)
    do i = 1, n
        read(10,*) a(i,1:n)
    end do
    a(:,n+1) = (/ sqrt(pi), exp(-1d0), sqrt(2d0), -log(2d0) /)
    write(20,*) 'Augmented matrix:'
    call show()
    do k = 1, n - 1
        p = k - 1 + maxloc(abs(a(k:n,k)), 1)
        if (p /= k) then
            row = a(k,:)
            a(k,:) = a(p,:)
            a(p,:) = row
            write(20,'(/,a,i1,a,i1)') ' Interchange R', k, ' <-> R', p
        end if
        do i = k + 1, n
            m = a(i,k)/a(k,k)
            a(i,:) = a(i,:) - m*a(k,:)
            write(20,'(a,i1,a,i1,a,f10.6,a,i1)') ' R', i, ' = R', i, ' - (', m, ') R', k
        end do
        write(20,'(a,i1,a)') ' After step ', k, ':'
        call show()
    end do
    do i = n, 1, -1
        x(i) = (a(i,n+1) - sum(a(i,i+1:n)*x(i+1:n)))/a(i,i)
    end do
    write(20,'(/,a)') ' Solution:'
    do i = 1, n
        write(20,'(a,i1,a,f12.6)') '   x', i, ' =', x(i)
    end do
contains
    subroutine show()
        do i = 1, n
            write(20,'(5f12.5)') a(i,:)
        end do
    end subroutine show
end program a7q2
